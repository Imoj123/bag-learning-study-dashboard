from datetime import datetime

from pydantic import BaseModel

from app.models.activity import ActivityType


class ActivityCreate(BaseModel):
    type: ActivityType
    score: int | None = None


class ActivityResponse(BaseModel):
    id: int
    student_id: int
    type: ActivityType
    score: int | None
    created_at: datetime

    model_config = {
        "from_attributes": True
    }