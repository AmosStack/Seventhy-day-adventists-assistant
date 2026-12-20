import uuid

from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session


from app.database.connection import get_db
from app.database.models import Conversation, ChatMessage

from app.services.ai_service import generate_response
from app.services.rag_service import retrieve_information

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    language: str = "English"
    conversation_id: str | None = None


@router.post("/")
async def chat(
    request: ChatRequest,
    db: Session = Depends(get_db)
):

    if not request.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty."
        )

    try:

        conversation = None

        if request.conversation_id:

            conversation = db.query(Conversation).filter(
                Conversation.conversation_id == request.conversation_id
            ).first()

            if conversation is None:
                raise HTTPException(
                    status_code=404,
                    detail="Conversation not found."
                )

        else:

            conversation = Conversation(
                conversation_id=str(uuid.uuid4()),
                language=request.language
            )

            db.add(conversation)
            db.commit()
            db.refresh(conversation)

        history = db.query(ChatMessage).filter(
            ChatMessage.conversation_id == conversation.id
        ).order_by(ChatMessage.id.asc()).all()

        chat_history = [
            {
                "role": item.role,
                "content": item.content
            }
            for item in history[-20:]
        ]
        
        retrieved_documents = retrieve_information(
            request.message,
            top_k=5
        )

        context = "\n\n".join([

            f"""
            Source: {doc['source']}
            Category: {doc['category']}
            Page: {doc['page']}

            Content:
            {doc['content']}
            """

            for doc in retrieved_documents

        ])

        
        
        answer = generate_response(

            message=request.message,
            language=request.language,
            history=chat_history,
            context=context

        )

        user_message = ChatMessage(
            conversation_id=conversation.id,
            role="user",
            content=request.message
        )

        assistant_message = ChatMessage(
            conversation_id=conversation.id,
            role="assistant",
            content=answer
        )

        db.add(user_message)
        db.add(assistant_message)

        db.commit()
        
        
        
        
        return {
            "conversation_id": conversation.conversation_id,
            "response": answer,
            "language": request.language,
            "sources": [
                {
                    "document": doc["source"],
                    "category": doc["category"],
                    "page": doc["page"]
                }
                for doc in retrieved_documents
            ]
        }

        

    except HTTPException:
        raise

    except Exception as e:

        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=f"Chat service error: {str(e)}"
        )