"""
Exercises 11.1 (tokens and the guard) and 11.2 (the routes use them).

Day 68 teaches Flask-Login with server-side SESSIONS — a signed cookie plus
session state on the server. That fits a server-rendered app. This is a
single-page app talking to a JSON API, so it uses a JWT the client sends in an
Authorization header.

Take from Day 68: password hashing, the @login_required *pattern*, and why a
wrong email and a wrong password must produce the same error.
Replace: the session mechanism.
"""
from functools import wraps

from flask import current_app, g, request

from . import db, error
from .models import User


def make_token(user) -> str:
    """Exercise 11.1 — sign a 24-hour HS256 token.

    Payload: sub (the user id), iat, exp. Signed with SECRET_KEY from the
    environment — never committed, and different in production.

    Why 24 hours and not 30 days: the token lives in localStorage, which any
    JavaScript on the page can read. A short life limits the damage. See the
    security note in 03-backend.md.
    """
    # TODO 11.1
    raise NotImplementedError("Exercise 11.1")


def login_required(fn):
    """Exercise 11.1 — the guard.

    Pull the Authorization header, verify the token, load the user, and put it
    on g.current_user. Every task and tag route wears this.

    The one rule that matters: a missing, malformed, or EXPIRED token is a 401.
    Never a 500, and never a traceback. Let a bad token be a normal outcome.
    """
    @wraps(fn)
    def wrapper(*args, **kwargs):
        # TODO 11.1
        #   1. header must start with "Bearer "
        #   2. jwt.decode(...) — catch jwt.PyJWTError, which covers expiry,
        #      a bad signature, and garbage alike
        #   3. load the user; a token for a deleted user is also a 401
        #   4. g.current_user = user, then call through
        raise NotImplementedError("Exercise 11.1")
    return wrapper


def current_user_id() -> int:
    """Given, and the seam that makes STEP 11 a small change.

    Until Exercise 11.1, every route needs a user_id but there is no auth, so
    this returns the seeded dev user. Afterwards it returns g.current_user.id.
    ONE place to change — which is the whole reason it exists.
    """
    if hasattr(g, "current_user"):
        return g.current_user.id
    return current_app.config["DEV_USER_ID"]
