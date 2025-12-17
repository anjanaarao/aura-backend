import json
from pathlib import Path

# -------------------------------------------------
# Base paths
# -------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "app" / "mock_data"


# -------------------------------------------------
# Utilities
# -------------------------------------------------

def load_json(filename: str):
    path = DATA_DIR / filename
    with open(path, "r") as f:
        return json.load(f)


# -------------------------------------------------
# Load datasets
# -------------------------------------------------

USERS = load_json("users.json")
OFFERS = load_json("offers.json")
INVENTORY = load_json("inventory.json")
CONTEXT_PRESETS = load_json("context.json")


# -------------------------------------------------
# Getters used by agents
# -------------------------------------------------

def get_user(user_id: str):
    return next((u for u in USERS if u["user_id"] == user_id), None)


def get_offer(user_id: str):
    return next((o for o in OFFERS if o["user_id"] == user_id), None)


def get_inventory():
    return INVENTORY


# -------------------------------------------------
# Context builder (FIXED + EXTENDED)
# -------------------------------------------------

def build_context_from_request(request):
    """
    Builds a unified user context from the incoming API request.
    Adds time/channel/weather context using context presets.
    """

    # Match context preset by channel (Online / InStore)
    matched_context = next(
        (
            ctx for ctx in CONTEXT_PRESETS
            if ctx["channel"].lower() == (request.channel or "").lower()
        ),
        CONTEXT_PRESETS[0]  # safe fallback
    )

    return {
        "user_id": request.user_id,
        "channel": request.channel,
        "mood_hint": request.mood_hint,
        "time_of_day": matched_context["time_of_day"],
        "weather": matched_context["weather"],
    }
