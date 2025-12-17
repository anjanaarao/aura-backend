from app.schemas.agents import EmotionAgentOutput, Mood, UserContext

async def run_emotion_agent(ctx: UserContext) -> EmotionAgentOutput:
    mood = Mood.excited if ctx.mood_hint == "excited" else Mood.neutral
    return EmotionAgentOutput(
        detected_mood=mood,
        tone="upbeat" if mood == Mood.excited else "warm",
        trigger_reasons=["emotion_detected"]
    )
