from core.context_store import get_offer

def run_loyalty_agent(context):
    offer = get_offer(context.user_id)

    if not offer or not offer["eligible"]:
        return None

    urgency = "low"
    triggers = ["coupon_available"]

    if offer["expires_in_hours"] is not None:
        if offer["expires_in_hours"] <= 3:
            urgency = "high"
            triggers = ["coupon_expiring_soon"]
        elif offer["expires_in_hours"] <= 24:
            urgency = "medium"

    return {
        "coupon_code": offer["coupon_code"],
        "discount": offer["discount"],
        "urgency": urgency,
        "trigger_reasons": triggers
    }
