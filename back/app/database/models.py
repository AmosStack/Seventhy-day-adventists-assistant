from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Float, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.database.connection import Base


class Conversation(Base):

    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)

    conversation_id = Column(
        String,
        unique=True,
        index=True,
        nullable=False
    )

    language = Column(String, default="English")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    messages = relationship(
        "ChatMessage",
        back_populates="conversation",
        cascade="all, delete-orphan"
    )


class ChatMessage(Base):

    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)

    conversation_id = Column(
        Integer,
        ForeignKey("conversations.id"),
        nullable=False
    )

    role = Column(String, nullable=False)

    content = Column(Text, nullable=False)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    conversation = relationship(
        "Conversation",
        back_populates="messages"
    )
    
    

class Church(Base):

    __tablename__ = "churches"

    id = Column(Integer, primary_key=True, index=True)

    # Church information
    name = Column(String(200), nullable=False)

    address = Column(String(500), nullable=True)

    city = Column(String(100), nullable=True)

    region = Column(String(100), nullable=True)

    country = Column(String(100), default="Tanzania")

    phone = Column(String(50), nullable=True)

    website = Column(String(300), nullable=True)

    # Google Maps information
    google_place_id = Column(
        String(255),
        unique=True,
        nullable=True,
        index=True
    )

    latitude = Column(Float, nullable=False)

    longitude = Column(Float, nullable=False)

    google_maps_url = Column(String(500), nullable=True)

    # Verification
    verified = Column(Boolean, default=False)

    active = Column(Boolean, default=True)