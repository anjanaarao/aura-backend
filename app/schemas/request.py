from pydantic import BaseModel  # pyright: ignore[reportMissingImports]

class ProactiveRequest(BaseModel):
    user_id: str
    channel: str | None = None
    mood_hint: str | None = None
