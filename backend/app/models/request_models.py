from pydantic import BaseModel
from typing import Optional

class RecommendRequest(BaseModel):
    query: str
    lat: Optional[float] = None
    lng: Optional[float] = None
    radius: Optional[int] = None
    limit: Optional[int] = 10
