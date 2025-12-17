from enum import Enum
from typing import List, Optional
from pydantic import BaseModel  # pyright: ignore[reportMissingImports]

class UrgencyLevel(str, Enum):
    low = "low"
    medium = "medium"
    high = "high"

class Channel(str, Enum):
    online = "online"
    in_store = "in_store"

class Mood(str, Enum):
    excited = "excited"
    neutral = "neutral"
    frustrated = "frustrated"

class UserContext(BaseModel):
    user_id: str
    channel: Optional[Channel] = None
    mood_hint: Optional[str] = None

class LoyaltyAgentOutput(BaseModel):
    coupon_code: Optional[str]
    loyalty_tier: str
    expiry_urgency: UrgencyLevel
    trigger_reasons: List[str]

class RecommendationItem(BaseModel):
    sku: str
    name: str
    price: float
    in_stock: bool

class InventoryAgentOutput(BaseModel):
    wishlist_item: Optional[str]
    low_stock: bool
    recommendations: List[RecommendationItem]
    trigger_reasons: List[str]

class EmotionAgentOutput(BaseModel):
    detected_mood: Mood
    tone: str
    trigger_reasons: List[str]

class ContextAgentOutput(BaseModel):
    local_time: str
    channel: Channel
    day_type: str
    trigger_reasons: List[str]
