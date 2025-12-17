from app.agents.context import run_context_agent
from app.agents.emotion import run_emotion_agent
from app.agents.inventory import run_inventory_agent
from app.agents.loyalty import run_loyalty_agent
from app.agents.master import build_master_response

async def run_proactive_flow(ctx):
    loyalty = await run_loyalty_agent(ctx)
    inventory = await run_inventory_agent(ctx)
    emotion = await run_emotion_agent(ctx)
    context = await run_context_agent(ctx)
    return build_master_response(loyalty, inventory, emotion, context)
