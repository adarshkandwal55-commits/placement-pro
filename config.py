import os, secrets

class Config:
    SECRET_KEY = os.environ.get("PP_SECRET_KEY") or secrets.token_hex(32)
    SESSION_COOKIE_NAME     = "pp_session"
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = "Lax"
    SESSION_COOKIE_SECURE   = os.environ.get("FLASK_ENV") == "production"
    PERMANENT_SESSION_LIFETIME = 60 * 60 * 24 * 30  # 30 days
    DEBUG = os.environ.get("FLASK_DEBUG", "1") == "1"
