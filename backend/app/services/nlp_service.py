from app.core.config import settings
from app.llm.gemini_client import parse_query_with_gemini

def extract_attributes(user_query: str) -> dict:
    """
    Calls the chosen LLM client to extract attributes.
    """
    # switch by provider if needed
    if settings.LLM_PROVIDER == "gemini":
        return parse_query_with_gemini(user_query)
    else:
        # fallback to gemini wrapper for now
        return parse_query_with_gemini(user_query)
