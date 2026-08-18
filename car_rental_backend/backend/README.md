# Car Rental — Django Backend

A REST API built with Django + Django REST Framework that powers the React
car rental frontend: authentication, car listings, bookings, and a contact form.

## Stack
- Django 5/6, Django REST Framework
- Token authentication (`rest_framework.authtoken`)
- SQLite (default) — swap `DATABASES` in `mypro/settings.py` for Postgres/MySQL in production
- django-cors-headers (CORS opened for `http://localhost:3000`)

## Setup

```bash
cd mypro
python -m venv env
source env/bin/activate        # Windows: env\Scripts\activate
pip install -r ../requirements.txt

python manage.py migrate
python manage.py seed_cars     # adds 6 sample cars
python manage.py createsuperuser   # for /admin/

python manage.py runserver
```

The API will be at `http://127.0.0.1:8000/`. Add photos to the seeded cars
from `http://127.0.0.1:8000/admin/` (Car → edit → Image) for the frontend to
show real pictures instead of the placeholder.

## API Endpoints

### Auth (`/api/auth/`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register/` | — | `{full_name, email, phone, password, confirm_password}` → creates a user, returns `{token, user}` |
| POST | `/api/auth/login/` | — | `{email, password}` → returns `{token, user}` |
| POST | `/api/auth/logout/` | Token | deletes the current token |
| GET | `/api/auth/profile/` | Token | current user's info |

### Cars (`/api/cars/`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/cars/` | — | list all cars (`?available=true` to filter) |
| GET | `/api/cars/<id>/` | — | car detail |

### Bookings (`/api/bookings/`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/bookings/` | Token | `{car, customer_name, email, phone, booking_date, return_date}` → creates a booking, price auto-calculated |
| GET | `/api/bookings/mine/` | Token | list the logged-in user's bookings |
| POST | `/api/bookings/<id>/cancel/` | Token | cancel one of your bookings |

### Contact (`/api/contact/`)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/contact/` | — | `{full_name, email, subject, message}` |

## Authenticating requests

Send the token from login/register on every authenticated request:

```
Authorization: Token 9944b09199c62bcf9418ad846dd0e4bbdfc6ee4
```

## Notes
- `DEBUG = True` and `SECRET_KEY` are for local development only — replace
  both before deploying.
- `CORS_ALLOWED_ORIGINS` includes `localhost:3000` and `127.0.0.1:3000`,
  matching the React dev server. Add your production frontend URL there too.
- Uploaded car images are served from `/media/` while `DEBUG=True`; configure
  proper media storage (S3, etc.) for production.
