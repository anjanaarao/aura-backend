from datetime import datetime
from app.schemas.agents import Channel, ContextAgentOutput, UserContext

async def run_context_agent(ctx: UserContext) -> ContextAgentOutput:
    return ContextAgentOutput(
        local_time=datetime.utcnow().isoformat(),
        channel=ctx.channel if ctx.channel else Channel.online,
        day_type="weekday",
        trigger_reasons=["context_time"]
    )
