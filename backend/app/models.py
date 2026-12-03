"""
Exercises 9.1 (the models) and 9.2 (serialisation).

Write ALL FOUR models now, even though tags aren't used until STEP 14 — one
migration is cheaper than four. Read the ERD in 99-reference.md first.
"""
from . import db

# TODO 9.1: the two Postgres ENUM types.
#   task_status   → 'todo', 'in_progress', 'done'
#   task_priority → 'low', 'medium', 'high'
# Use sqlalchemy.Enum with an explicit `name=`, or Alembic can't create them.
# Why an enum and not a VARCHAR with a check constraint: the three columns are
# part of the product, not user-configurable, and Postgres then rejects a bad
# value even when it arrives by psql rather than through your API.

# TODO 9.1: task_tags — the many-to-many join TABLE (db.Table, not a model).
#           Composite primary key (task_id, tag_id), which is also what stops
#           the same tag being attached to a task twice.


class User(db.Model):
    __tablename__ = "users"
    # TODO 9.1: id, email (unique), password_hash, display_name, created_at
    # TODO 9.1: a `tasks` relationship with cascade="all, delete-orphan"


class Task(db.Model):
    __tablename__ = "tasks"
    # TODO 9.1: every column from the ERD. user_id is a FK with
    #           ondelete="CASCADE". position is NOT NULL.
    # TODO 9.1: relationships to User and (via task_tags) to Tag.
    # TODO 9.1: the composite index idx_tasks_board on
    #           (user_id, status, position) — it covers the hottest query in
    #           the app, which is "this user's board, in order".

    def to_dict(self):
        """Exercise 9.2 — the task object from 99-reference.md.

        Put it HERE, in one place, or three routes will each invent a slightly
        different task shape and the frontend will break on one of them.

        Watch the formats: due_date is 'YYYY-MM-DD', timestamps are
        'YYYY-MM-DDTHH:MM:SSZ', and a missing value is null — never omitted
        and never an empty string.
        """
        # TODO 9.2
        raise NotImplementedError("Exercise 9.2")


class Tag(db.Model):
    __tablename__ = "tags"
    # TODO 9.1: id, user_id FK, name, colour (CHAR(7))
    # TODO 9.1: UniqueConstraint(user_id, name) — this is what turns a
    #           duplicate tag name into a clean 409 instead of a 500.

    def to_dict(self):
        # TODO 9.2
        raise NotImplementedError("Exercise 9.2")
