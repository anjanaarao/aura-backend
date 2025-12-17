from fastapi import APIRouter  # pyright: ignore[reportMissingImports]
from app.schemas.request import ProactiveRequest
from app.services.orchestrator import run_proactive_flow
from core.context_store import build_context_from_request

router = APIRouter()

@router.post("/proactive-message")
async def proactive_message(payload: ProactiveRequest):
    ctx = build_context_from_request(payload.user_id, payload.channel, payload.mood_hint)
    return await run_proactive_flow(ctx)
