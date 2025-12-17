from typing import List
from pydantic import BaseModel  # pyright: ignore[reportMissingImports]
from app.schemas.agents import Channel, Mood, RecommendationItem, UrgencyLevel

class ProactiveMetadata(BaseModel):
    proactive: bool
    priority: UrgencyLevel
    channel: Channel

class ProactiveResponse(BaseModel):
    message: str
    mood: Mood
    urgency: UrgencyLevel
    recommendations: List[RecommendationItem]
    trigger_reasons: List[str]
    metadata: ProactiveMetadata
