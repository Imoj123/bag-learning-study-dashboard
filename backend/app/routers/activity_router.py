from fastapi import APIRouter, Depends, HTTPException
from app.auth import verify_api_key
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.activity import Activity
from app.repositories.activity_repository import ActivityRepository
from app.schemas.activity import ActivityCreate, ActivityResponse
from typing import Optional

router = APIRouter(prefix="/activities", tags=["Activities"])


@router.get("/", response_model=list[ActivityResponse])
def get_activities(
    type: Optional[str] = None,
    limit: int = 20,
    offset: int = 0,
    db: Session = Depends(get_db),
    _: None = Depends(verify_api_key)
):
    return ActivityRepository.get_all(
        db,
        activity_type=type,
        limit=limit,
        offset=offset
    )


@router.post("/", response_model=ActivityResponse)
def create_activity(activity: ActivityCreate, db: Session = Depends(get_db)):
    db_activity = Activity(
        student_id=activity.student_id,
        type=activity.type,
        score=activity.score
    )

    return ActivityRepository.create(db, db_activity)