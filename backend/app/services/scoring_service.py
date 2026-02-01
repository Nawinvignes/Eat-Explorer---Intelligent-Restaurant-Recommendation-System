import numpy as np

# default weights (tweakable)
WEIGHTS = {
    "cuisine_match": 0.30,
    "style_match": 0.25,
    "popularity": 0.20,
    "distance": 0.15,
    "budget": 0.10
}

def compute_score(attrs: dict, place: dict):
    """
    attrs: extracted attributes from LLM
    place: normalized place dict with keys: popularity, distance_m, categories, price_level
    Returns normalized score (0-1)
    """
    # cuisine match (binary)
    cuisine_score = 0.0
    if attrs.get("cuisine") and place.get("category"):
        cuisine_score = 1.0 if attrs["cuisine"].lower() in place["category"].lower() else 0.0

    # style match from reviews or tags (simple heuristic)
    style_score = 0.0
    desired_styles = attrs.get("food_style") or []
    if desired_styles and place.get("tags"):
        matched = 0
        for s in desired_styles:
            if s.lower() in place["tags"].lower():
                matched += 1
        style_score = matched / len(desired_styles)

    # popularity: assume 0-100 -> normalize
    pop = place.get("popularity") or 0
    pop_score = min(max(pop / 100.0, 0.0), 1.0)

    # distance: closer is better. We'll convert meters -> score where 0 meters ->1, 5000m->0
    dist = place.get("distance_m") or 5000
    dist_score = max(0.0, 1 - (dist / 5000.0))

    # budget: if budget given, check approximate price level
    budget_score = 0.5
    b = attrs.get("budget")
    if b and place.get("price_level"):
        place_price = place["price_level"]  # expected numeric scale 1-4
        # simple heuristic: cheaper budgets match lower price levels
        if b < 150:
            budget_score = 1.0 if place_price <= 2 else 0.0
        elif b < 400:
            budget_score = 1.0 if place_price <= 3 else 0.0
        else:
            budget_score = 1.0

    # combine
    final = (WEIGHTS["cuisine_match"] * cuisine_score +
             WEIGHTS["style_match"] * style_score +
             WEIGHTS["popularity"] * pop_score +
             WEIGHTS["distance"] * dist_score +
             WEIGHTS["budget"] * budget_score)
    # normalize to 0-1
    final = min(max(final, 0.0), 1.0)
    return final
