"""
Exercise 7.1 — the application factory.

Why a factory rather than a module-level `app = Flask(__name__)`: it lets you
create a second app with different config (a test database) without the two
fighting over global state, and it means blueprints import cleanly.
"""
import os

from flask import Flask, jsonify
from flask_cors import CORS
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()
migrate = Migrate()


def error(code: str, message: str, status: int):
    """Given — the ONE error shape the whole API uses. See 99-reference.md.

    A React client that receives an HTML traceback where it expected JSON fails
    with a parse error and tells you nothing. Every error goes through here.
    """
    return jsonify({"error": {"code": code, "message": message}}), status


def create_app(config: dict | None = None) -> Flask:
    app = Flask(__name__)

    # TODO 7.1: read SECRET_KEY and SQLALCHEMY_DATABASE_URI from the
    #           environment. Some hosts still hand out postgres:// URLs, which
    #           SQLAlchemy 2 rejects — normalise it to postgresql://.
    # TODO 7.1: apply the `config` override if one was passed (tests use it).

    # TODO 7.1: init db and migrate against the app.

    # TODO 7.1: enable CORS for FRONTEND_ORIGIN only. The React dev server is
    #           on 5173 and Flask on 5000 — different origins. Never CORS(app)
    #           with defaults in anything you deploy.

    # TODO 7.1: register the blueprints under their url_prefixes:
    #             routes.tasks → /api/tasks
    #             routes.tags  → /api/tags   (Exercise 14.1)
    #             routes.auth  → /api/auth   (Exercise 11.2)
    #           Import them INSIDE this function, not at module scope, or you
    #           will get a circular import with models.py.

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok"})

    # TODO 7.1: JSON error handlers for 404 and 500, using error() above.

    return app
