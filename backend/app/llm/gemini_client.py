# import google.generativeai as genai
# from app.core.config import settings
# import json

# # Configure Gemini with your API key
# genai.configure(api_key=settings.GEMINI_API_KEY)

# PROMPT_BASE = open("app/llm/prompts/food_extraction_prompt.txt").read()

# def parse_query_with_gemini(user_query: str) -> dict:
#     """
#     Calls Gemini model and extracts food attributes as JSON.
#     """

#     full_prompt = f"""
# {PROMPT_BASE}

# Query:
# \"\"\"{user_query}\"\"\"
#     """

#     try:
#         model = genai.GenerativeModel("gemini-1.5-flash")
#         response = model.generate_content(full_prompt)

#         # Gemini sometimes wraps JSON with ```json, so clean it
#         text = response.text.strip()

#         if text.startswith("```"):
#             text = text.replace("```json", "").replace("```", "").strip()

#         return json.loads(text)

#     except Exception as e:
#         print("Gemini parsing error:", e)
#         # fallback safe structure
#         return {
#             "mood": None,
#             "cuisine": None,
#             "food_style": None,
#             "budget": None,
#             "location": None,
#             "meal_type": None,
#             "dietary_preference": None,
#             "group_size": None
#         }
import google.generativeai as genai
import json
from app.core.config import settings

genai.configure(api_key=settings.GEMINI_API_KEY)

PROMPT_BASE = open("app/llm/prompts/food_extraction_prompt.txt").read()

def parse_query_with_gemini(user_query: str) -> dict:
    full_prompt = f"""
{PROMPT_BASE}

User Query:
\"\"\"{user_query}\"\"\"

Return ONLY a valid JSON object. No extra text.
"""

    try:
        model = genai.GenerativeModel("models/gemini-2.5-flash")
        response = model.generate_content(full_prompt)

        text = response.text.strip()

        if text.startswith("```"):
            text = text.replace("```json", "").replace("```", "").strip()

        start = text.find("{")
        end = text.rfind("}") + 1
        text = text[start:end]

        return json.loads(text)

    except Exception as e:
        print("Gemini parsing error:", e)
        return {
            "mood": None,
            "cuisine": None,
            "food_style": None,
            "budget": None,
            "location": None,
            "meal_type": None,
            "dietary_preference": None,
            "group_size": None
        }
