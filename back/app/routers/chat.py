from fastapi import APIRouter

router = APIRouter()


@router.get("/")
async def chat_status():
    return {
        "status": "success",
        "message": "SDA Smart Assist Chat API is running"
    }