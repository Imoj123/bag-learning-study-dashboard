from fastapi import APIRouter, Depends, HTTPException
from app.auth import verify_api_key
from sqlalchemy.orm import Session

from app.database import get_db

from app.models.student import Student      # or student if you renamed it
from app.models.activity import Activity, ActivityType

from app.repositories.student_repository import StudentRepository
from app.repositories.activity_repository import ActivityRepository

from app.schemas.student import StudentCreate, StudentResponse
from app.schemas.activity import ActivityCreate, ActivityResponse
from typing import Optional

router = APIRouter(prefix="/students", tags=["Students"])


@router.get("/", response_model=list[StudentResponse])
def get_students(
    db: Session = Depends(get_db),
    _: None = Depends(verify_api_key)
):
    return StudentRepository.get_all(db)


@router.post("/", response_model=StudentResponse)
def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    db_student = Student(
        group_id=student.group_id,
        name=student.name,
        email=student.email
    )

    return StudentRepository.create(db, db_student)

@router.get("/{student_id}/activities", response_model=list[ActivityResponse])
def get_student_activities(
    student_id: int,
    type: Optional[str] = None,
    limit: int = 20,
    offset: int = 0,
    db: Session = Depends(get_db)
):
    student = StudentRepository.get_by_id(db, student_id)

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    return ActivityRepository.get_by_student(
        db=db,
        student_id=student_id,
        activity_type=type,
        limit=limit,
        offset=offset
    )

@router.post(
    "/{student_id}/activities",
    response_model=ActivityResponse,
    status_code=201
)
def create_activity_for_student(
    student_id: int,
    activity: ActivityCreate,
    db: Session = Depends(get_db)
):
    # Check student exists
    student = StudentRepository.get_by_id(db, student_id)

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    # Validation for quiz scores
    if activity.type == "quiz_attempted":
        if activity.score is None or not (0 <= activity.score <= 100):
            raise HTTPException(
                status_code=422,
                detail="Quiz score must be between 0 and 100."
            )
    else:
        if activity.score is not None:
            raise HTTPException(
                status_code=422,
                detail="Only quiz_attempted activities may have a score."
            )

    db_activity = Activity(
        student_id=student_id,
        type=activity.type,
        score=activity.score
    )

    return ActivityRepository.create(db, db_activity)