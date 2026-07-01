from datetime import datetime
from pydantic import BaseModel


class StudentStatsResponse(BaseModel):
    student_id: int
    student_name: str

    total_activities: int

    lessons_completed: int
    quizzes_attempted: int
    notes_added: int

    average_quiz_score: float | None

    last_active: datetime | None