from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.connection import Base, engine
from app.database import models

from app.routers import chat, churches

app = FastAPI(
    title="SDA Smart Assist API",
    description="AI-powered Seventh-day Adventist Smart Assistant",
    version="1.0.0"
)

# CORS CONFIGURATION

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)

# REGISTER ROUTERS

app.include_router(
    chat.router,
    prefix="/api/chat",
    tags=["AI Chat"]
)

app.include_router(
    churches.router,
    prefix="/api/churches",
    tags=["Church Discovery"]
)



@app.get("/")
def home():
    return {
        "message": "Welcome to SDA Smart Assist API",
        "status": "Running",
        "version": "1.0.0"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }