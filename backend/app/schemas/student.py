from datetime import datetime

from pydantic import BaseModel, EmailStr


class StudentCreate(BaseModel):
    group_id: int
    name: str
    email: EmailStr


class StudentResponse(BaseModel):
    id: int
    group_id: int
    name: str
    email: EmailStr
    created_at: datetime

    model_config = {
        "from_attributes": True
    }