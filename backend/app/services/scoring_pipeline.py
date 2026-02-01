from app.services.scoring_service import compute_score

def rank_places(attrs, places):
    """
    places: list of normalized place dicts
    returns list sorted by score desc with reason
    """
    ranked = []
    for p in places:
        score = compute_score(attrs, p)
        reason_parts = []
        if attrs.get("food_style"):
            reason_parts.append(f"Matches style {attrs.get('food_style')}")
        if attrs.get("cuisine") and p.get("category"):
            if attrs.get("cuisine").lower() in p.get("category").lower():
                reason_parts.append(f"Matches cuisine {attrs.get('cuisine')}")
        if p.get("distance_m") is not None:
            d_km = p["distance_m"] / 1000.0
            reason_parts.append(f"{d_km:.1f} km away")
        if p.get("popularity"):
            reason_parts.append(f"Popular (score {p.get('popularity')})")
        reason = ". ".join(reason_parts) if reason_parts else None

        p["score"] = score
        p["reason"] = reason
        ranked.append(p)
    ranked = sorted(ranked, key=lambda x: x["score"], reverse=True)
    return ranked