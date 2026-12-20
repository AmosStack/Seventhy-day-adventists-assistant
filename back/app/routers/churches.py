from fastapi import APIRouter

router = APIRouter()


@router.get("/")
async def church_status():
    return {
        "status": "success",
        "message": "SDA Church Discovery API is running"
    }