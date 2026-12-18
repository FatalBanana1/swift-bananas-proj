import os
import re
import secrets


production = os.getenv("FLASK_ENV") == "production"
schema = os.getenv("SCHEMA", "swift")
if production and not re.fullmatch(r"[a-z_][a-z0-9_]{0,62}", schema):
    raise RuntimeError("SCHEMA must be a lowercase PostgreSQL identifier.")


def database_uri():
    url = os.getenv("DATABASE_URL")
    if not url:
        if production:
            raise RuntimeError("Production requires DATABASE_URL.")
        return "sqlite:///swift.db"
    for prefix in ("postgres://", "postgresql://"):
        if url.startswith(prefix):
            return "postgresql+psycopg://" + url[len(prefix):]
    if production and not url.startswith("postgresql+psycopg://"):
        raise RuntimeError("Production requires PostgreSQL.")
    return url


class Config:
    SQLALCHEMY_DATABASE_URI = database_uri()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = os.getenv("SECRET_KEY")
    if not SECRET_KEY:
        if production:
            raise RuntimeError("Production requires SECRET_KEY.")
        SECRET_KEY = secrets.token_hex(32)
    SESSION_COOKIE_SECURE = production
    SESSION_COOKIE_SAMESITE = "Lax"
