from flask import Blueprint
from app.api.endpoints.recommendations import bp as rec_bp

api_bp = Blueprint("api", __name__, url_prefix="/api")

def register_api(app):
    app.register_blueprint(api_bp)
    app.register_blueprint(rec_bp, url_prefix="/api")
