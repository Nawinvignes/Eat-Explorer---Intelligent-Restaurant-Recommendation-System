def normalize_foursquare_item(item):
    """
    Convert raw foursquare item to our canonical dict.
    Fields expected to be present (best-effort):
    - place_id, name, category, popularity, geocodes, distance, address, rating, price
    """
    canonical = {}
    canonical['place_id'] = item.get('fsq_id') or item.get('id')
    canonical['name'] = item.get('name')
    # category pick
    cats = item.get('categories') or []
    canonical['category'] = cats[0]['name'] if cats else None
    canonical['popularity'] = item.get('popularity') or item.get('rating') or 0
    # geocode
    geo = item.get('geocodes', {}).get('main', {})
    canonical['lat'] = geo.get('latitude')
    canonical['lng'] = geo.get('longitude')
    canonical['distance_m'] = item.get('distance') or None
    location = item.get('location', {})
    canonical['address'] = ", ".join(filter(None, [
        location.get('address'),
        location.get('locality'),
        location.get('region'),
    ]))
    # price handling: Foursquare price often as 1-4
    canonical['price_level'] = item.get('price') or None
    # tags from categories/description
    canonical['tags'] = " ".join([c.get('name','') for c in cats])
    canonical['menu_link'] = None
    return canonical
