# Registration endpoint

Requires Python 3.10+ and standard library only. Run `python server.py` (http://127.0.0.1:8765).

- `GET /health`: 200 JSON health response.
- `POST /api/register`: JSON with fullName, email, organisation, consent.
- Success: HTTP 201 and registrationId.
- Invalid fields: HTTP 422 with `fields` validation map.
- Malformed body: HTTP 400.

SQLite database is created locally on first run; do not commit actual contact submissions. The endpoint is for local functional testing, not public deployment. No external email dispatch or payment collection.
