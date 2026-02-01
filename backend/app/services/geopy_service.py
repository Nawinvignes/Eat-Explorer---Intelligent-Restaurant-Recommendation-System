from geopy.distance import geodesic

def distance_meters(user_lat, user_lng, place_lat, place_lng):
    try:
        return int(geodesic((user_lat, user_lng), (place_lat, place_lng)).meters)
    except Exception:
        return None
