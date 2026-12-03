"""
Exercise 8.1 — request validation.

Day 61 teaches Flask-WTForms, which renders fields and reads request.form.
This API receives request.json from fetch() and renders nothing, so validate
the dict instead.

The rules must match the frontend's (Exercise 5f.1) on purpose: client-side
validation is a courtesy to the user, server-side is the one that counts,
because anyone can curl.
"""
from marshmallow import EXCLUDE, Schema, fields, validate

STATUSES = ("todo", "in_progress", "done")
PRIORITIES = ("low", "medium", "high")


class NewTaskSchema(Schema):
    class Meta:
        unknown = EXCLUDE   # ignore junk keys rather than 400 on them

    # TODO 8.1: title (required, 1-200), description (optional, max 2000,
    #           nullable), status (defaults to 'todo', one of STATUSES),
    #           priority (defaults to 'medium'), due_date (optional Date).
    #
    # Deliberately ABSENT — and this is the exercise, not an oversight:
    # id, position, user_id, created_at, updated_at, completed_at.
    # The server owns those. Accepting them from the browser is the bug.


class TaskPatchSchema(NewTaskSchema):
    # TODO 8.1: same fields, but title is optional — a PATCH sends a subset.
    pass


class MoveSchema(Schema):
    # TODO 8.1: status (required, one of STATUSES) and position (required int,
    #           >= 0). Nothing else.
    pass


class RegisterSchema(Schema):
    # TODO 11.2: email (required, valid email), password (required, min 8),
    #            display_name (required, 1-100).
    pass


class LoginSchema(Schema):
    # TODO 11.2: email and password, both required.
    pass


class TagSchema(Schema):
    # TODO 14.1: name (required, 1-50), colour (required, exactly 7 chars,
    #            matching ^#[0-9a-fA-F]{6}$).
    pass


class TagIdsSchema(Schema):
    # TODO 14.2: tag_ids — a required list of ints.
    pass
