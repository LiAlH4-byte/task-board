"""
Exercises 14.1 (tag CRUD) and 14.2 (attach tags to a task).
Contract in 99-reference.md.
"""
from flask import Blueprint, g, jsonify

from .. import db, error
from ..auth import current_user_id, login_required
from ..models import Tag, Task
from ..schemas import TagIdsSchema, TagSchema
from ..validation import validate_body

bp = Blueprint("tags", __name__)


@bp.get("")
@login_required
def list_tags():
    # TODO 14.1
    raise NotImplementedError("Exercise 14.1")


@bp.post("")
@login_required
@validate_body(TagSchema())
def create_tag():
    # TODO 14.1: a duplicate name must be a clean 409, not a 500.
    #            Catch IntegrityError and roll back — do NOT pre-check with a
    #            SELECT, which races against a concurrent insert.
    raise NotImplementedError("Exercise 14.1")


@bp.delete("/<int:tag_id>")
@login_required
def delete_tag(tag_id):
    # TODO 14.1: 204. The ON DELETE CASCADE on task_tags detaches it from
    #            every task — without deleting any of those tasks.
    raise NotImplementedError("Exercise 14.1")
