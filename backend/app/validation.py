"""
Exercise 8.2 — validate at the edge.

The point of this decorator: no route body should ever contain
`if not data.get("title")`. Validation happens once, before the handler runs,
and the handler can then trust its input completely.
"""
from functools import wraps

from flask import g, request
from marshmallow import ValidationError

from . import error


def validate_body(schema):
    """Load and validate request.json into g.data, or return a 400.

    Usage:
        @bp.post("")
        @validate_body(NewTaskSchema())
        def create_task():
            title = g.data["title"]     # guaranteed present and valid
    """
    def decorator(fn):
        @wraps(fn)                       # without this, Flask sees every
        def wrapper(*args, **kwargs):    # route as being named "wrapper"
            # TODO 8.2: load request.json through the schema into g.data.
            #   - malformed or missing JSON must be a 400, not a 500
            #     (request.get_json(silent=True) returns None instead of raising)
            #   - on ValidationError, return error("VALIDATION_ERROR", msg, 400)
            #     with the FIRST message, so the client has something to show
            return fn(*args, **kwargs)
        return wrapper
    return decorator
