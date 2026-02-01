from flask import Blueprint, request, jsonify
from app.models.request_models import RecommendRequest
from app.services.nlp_service import extract_attributes
from app.services.foursquare_service import search_places, get_place_details
from app.services.data_normalizer import normalize_foursquare_item
from app.services.geopy_service import distance_meters
from app.services.scoring_pipeline import rank_places
from app.core.mongo_client import save_query_log
from app.core.config import settings

bp = Blueprint("recommendations", __name__)

@bp.route("/recommend", methods=["POST"])
def recommend():
    try:
        payload = request.get_json() or {}
        req = RecommendRequest(**payload)
    except Exception as e:
        return jsonify({"error": "Invalid request", "details": str(e)}), 400

    # 1. Extract attributes via LLM
    attrs = extract_attributes(req.query)

    # 2. Determine search location
    lat = req.lat
    lng = req.lng
    if not lat or not lng:
        # If no coords, we might want to resolve attrs['location'] -> geocode (not implemented here)
        return jsonify({"error": "Latitude and longitude required"}), 400

    radius = req.radius or settings.DEFAULT_RADIUS_METERS

    # 3. Query Foursquare search (pass cuisine as query if available)
    search_query = attrs.get("cuisine") or req.query
    try:
        raw = search_places(lat, lng, search_query, radius=radius, limit=req.limit)
        items = raw.get("results") or raw.get("places") or []
    except Exception as e:
        return jsonify({"error": "External API failure", "details": str(e)}), 502

    # 4. Normalize and enrich
    places = []
    for it in items:
        p = normalize_foursquare_item(it)
        # compute distance if missing and lat/lng exists
        if (p.get("lat") is not None) and (p.get("lng") is not None):
            p["distance_m"] = distance_meters(lat, lng, p["lat"], p["lng"])
        # attempt to get details (menu/reviews)
        # NOTE: for rate limits, call details only for top N
        places.append(p)

    # 5. Score & rank
    ranked = rank_places(attrs, places)

    # 6. Log to DB (non-blocking in prod)
    try:
        save_query_log({
            "query": req.query,
            "attrs": attrs,
            "count_results": len(ranked)
        })
    except Exception:
        pass

    # 7. Build response
    from app.models.response_models import RecommendResponse, Restaurant
    top = []
    for r in ranked[:req.limit]:
        top.append(Restaurant(
            place_id=r.get("place_id"),
            name=r.get("name"),
            category=r.get("category"),
            popularity=r.get("popularity"),
            distance_m=r.get("distance_m"),
            address=r.get("address"),
            opening_hours=None,
            rating=None,
            menu_link=r.get("menu_link"),
            reason=r.get("reason"),
            score=r.get("score")
        ).dict())

    resp = RecommendResponse(query=req.query, attributes=attrs, recommendations=top)
    return jsonify(resp.dict()), 200
@bp.route("/debug/nlp", methods=["POST"])
def debug_nlp():
    data = request.get_json() or {}
    query = data.get("query", "")
    attrs = extract_attributes(query)
    return jsonify({
        "query": query,
        "attributes": attrs
    }), 200
