"""
Exercise 11.2 — register, log in, and identify the current user.
Contract in 99-reference.md. There is no logout endpoint: the client discards
the token.
"""
from flask import Blueprint, g, jsonify

from .. import db, error
from ..auth import login_required, make_token
from ..models import User
from ..schemas import LoginSchema, RegisterSchema
from ..validation import validate_body

bp = Blueprint("auth", __name__)


@bp.post("/register")
@validate_body(RegisterSchema())
def register():
    # TODO 11.2:
    #   - 409 if the email is taken
    #   - hash with werkzeug.security.generate_password_hash. NEVER store or
    #     log the plaintext.
    #   - store the email lowercased, so Sam@x.com and sam@x.com are one account
    #   - return a token immediately: a new user should land straight on their
    #     board, not be sent to the login form they just filled in
    raise NotImplementedError("Exercise 11.2")


@bp.post("/login")
@validate_body(LoginSchema())
def login():
    # TODO 11.2: check_password_hash, then return {token, user}.
    #
    # The security detail: a wrong EMAIL and a wrong PASSWORD must produce the
    # SAME 401 and the SAME message. Different responses let anyone test which
    # addresses are registered.
    raise NotImplementedError("Exercise 11.2")


@bp.get("/me")
@login_required
def me():
    # TODO 11.2: this is what AuthContext calls on mount to hydrate the user
    #            from a token found in localStorage.
    raise NotImplementedError("Exercise 11.2")
