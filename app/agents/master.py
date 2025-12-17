from app.schemas.response import ProactiveMetadata, ProactiveResponse
from app.schemas.agents import UrgencyLevel

def build_master_response(loyalty, inventory, emotion, context):
    message = (
        f"Hey! Your {loyalty.loyalty_tier} coupon is expiring and "
        f"{inventory.wishlist_item} is almost out of stock."
    )

    return ProactiveResponse(
        message=message,
        mood=emotion.detected_mood,
        urgency=UrgencyLevel.high,
        recommendations=inventory.recommendations,
        trigger_reasons=loyalty.trigger_reasons + inventory.trigger_reasons,
        metadata=ProactiveMetadata(
            proactive=True,
            priority=UrgencyLevel.high,
            channel=context.channel
        )
    )
