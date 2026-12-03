"""Given. Run with:  flask --app run run --debug"""
from dotenv import load_dotenv

load_dotenv()

from app import create_app  # noqa: E402  (must follow load_dotenv)

app = create_app()
