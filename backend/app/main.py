from app.routers.study_group_router import router as study_group_router
from app.routers.student_router import router as student_router
from app.routers.activity_router import router as activity_router

from fastapi import FastAPI
from sqlalchemy import text

from app.database import engine
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Bag Learning Study Activity API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "Bag Learning API is running!"
    }


@app.get("/health")
def health_check():
    with engine.connect() as connection:
        result = connection.execute(text("SELECT NOW();"))
        return {
            "database": "Connected",
            "server_time": str(result.scalar())
        }
    
app.include_router(study_group_router)
app.include_router(student_router)
app.include_router(activity_router)