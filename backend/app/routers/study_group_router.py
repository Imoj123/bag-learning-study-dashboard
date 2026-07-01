from fastapi import APIRouter, Depends, HTTPException
from app.auth import verify_api_key
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.study_group import StudyGroup
from app.repositories.study_group_repository import StudyGroupRepository
from app.repositories.student_repository import StudentRepository
from app.schemas.study_group import StudyGroupCreate, StudyGroupResponse
from app.schemas.student import StudentResponse
from app.schemas.stats import StudentStatsResponse
from app.schemas.chart import ActivityChartResponse

router = APIRouter(prefix="/study-groups", tags=["Study Groups"])


@router.get("/", response_model=list[StudyGroupResponse])
def get_students(
    db: Session = Depends(get_db),
    _: None = Depends(verify_api_key)
):
    return StudyGroupRepository.get_all(db)


@router.post("/", response_model=StudyGroupResponse)
def create_group(group: StudyGroupCreate, db: Session = Depends(get_db)):
    db_group = StudyGroup(name=group.name)
    return StudyGroupRepository.create(db, db_group)


@router.get("/{group_id}/students", response_model=list[StudentResponse])
def get_group_students(
    group_id: int,
    db: Session = Depends(get_db)
):
    return StudentRepository.get_by_group(db, group_id)

@router.get("/{group_id}/stats", response_model=list[StudentStatsResponse])
def get_group_stats(
    group_id: int,
    db: Session = Depends(get_db)
):
    group = StudyGroupRepository.get_by_id(db, group_id)

    if group is None:
        raise HTTPException(
            status_code=404,
            detail="Study group not found"
        )

    return StudyGroupRepository.get_group_stats(
        db=db,
        group_id=group_id
    )

@router.get(
    "/{group_id}/activity-chart",
    response_model=list[ActivityChartResponse]
)
def get_activity_chart(
    group_id: int,
    db: Session = Depends(get_db)
):
    group = StudyGroupRepository.get_by_id(db, group_id)

    if group is None:
        raise HTTPException(
            status_code=404,
            detail="Study group not found"
        )

    return StudyGroupRepository.get_activity_chart(
        db=db,
        group_id=group_id
    )