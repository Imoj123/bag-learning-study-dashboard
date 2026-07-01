from datetime import datetime

from pydantic import BaseModel


class StudyGroupCreate(BaseModel):
    name: str


class StudyGroupResponse(BaseModel):
    id: int
    name: str
    created_at: datetime

    model_config = {
        "from_attributes": True
    }