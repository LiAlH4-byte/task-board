"""
Exercise 9.3 — the dev user.  Run:  python seed.py

tasks.user_id is NOT NULL, but real auth doesn't arrive until STEP 11. So seed
one user and put its id in config as DEV_USER_ID, read through
auth.current_user_id(). ONE place, so Exercise 11.1 has one line to delete.

DELETE THIS FILE at Exercise 11.2.
"""
from dotenv import load_dotenv

load_dotenv()

from app import create_app, db          # noqa: E402
from app.models import User             # noqa: E402

app = create_app()

with app.app_context():
    # TODO 9.3: create dev@example.com if it isn't there, then print its id.
    #           Make it idempotent — running twice must not create two users
    #           or crash on the unique constraint.
    raise NotImplementedError("Exercise 9.3")
