import requests
from app.core.config import settings

FOURSQUARE_SEARCH_URL = "https://api.foursquare.com/v3/places/search"
FOURSQUARE_PLACE_URL = "https://api.foursquare.com/v3/places/{}"

HEADERS = {
    "Accept": "application/json",
    "Authorization": f"{settings.FOURSQUARE_API_KEY}"
}

def search_places(lat: float, lng: float, query: str, radius: int = 3000, limit: int = 10):
    params = {
        "query": query,
        "ll": f"{lat},{lng}",
        "radius": radius,
        "limit": limit
    }
    resp = requests.get(FOURSQUARE_SEARCH_URL, headers=HEADERS, params=params, timeout=8)
    resp.raise_for_status()
    return resp.json()  # contains list of places

def get_place_details(place_id: str):
    url = FOURSQUARE_PLACE_URL.format(place_id)
    resp = requests.get(url, headers=HEADERS, timeout=8)
    resp.raise_for_status()
    return resp.json()
