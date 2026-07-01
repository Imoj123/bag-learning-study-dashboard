import enum
from sqlalchemy import Column, Integer, DateTime, ForeignKey, Enum
from sqlalchemy.sql import func

from app.database import Base


class ActivityType(str, enum.Enum):
    lesson_completed = "lesson_completed"
    quiz_attempted = "quiz_attempted"
    note_added = "note_added"


class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    type = Column(Enum(ActivityType, name="activity_type"), nullable=False)
    score = Column(Integer, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())