from pydantic import BaseModel


class ActivityChartResponse(BaseModel):
    date: str
    activities: int