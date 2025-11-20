# Supabase demo

Minimal FastAPI + Supabase practice with a simple frontend. Provides signup, login and a homepage that fetches the current user's info.

## Repo layout
- `api/` — FastAPI backend (routes in `api/auth.py`)
- `db/` — DB & Supabase setup (`database.py`, `models.py`, schemas)
- `frontend/` — Next.js (or static) frontend under `frontend/src/app/`:
  - `login/page.js`
  - `signup/page.js`
  - `page.js` (homepage)
  - `src/lib/supabase.js` (client init)
  - `src/middleware.js` (Next middleware for SSR cookies)



## Environment variables
Create a `.env` (backend) and `.env.local` (frontend) with these values:

Backend `.env`:
```
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-service-or-anon-key
SUPABASE_JWT_SECRET=your-jwt-secret
DBPASS=your_db_password
```

Frontend `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Setup (backend)
1. Create and activate venv:
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate.ps1
   ```
2. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
   If on Windows use `psycopg2-binary` (already recommended).
3. Create DB tables (dev):
   ```powershell
   python -c "from db.database import engine, Base; Base.metadata.create_all(bind=engine)"
   ```
4. Run backend:
   ```powershell
   uvicorn api.main:app --reload
   ```
   Default: `http://127.0.0.1:8000`

## Setup (frontend)
- If using Next.js:
  ```powershell
  cd frontend
  npm install
  npm run dev
  ```
  Default: `http://localhost:3000`

## API endpoints (backend)
- GET `/user/get_user_info` — returns `{ id, username, email, full_name }` for authenticated user

## Auth flows

Client-managed Supabase (recommended)
   - Frontend uses `supabase.auth.signInWithPassword()` and `supabase.auth.getSession()` to get an access token.
   - Frontend sends `Authorization: Bearer <access_token>` to backend for protected calls.
   - Pros: simpler CORS handling in dev, Supabase JS handles refresh.
   - Cons: token accessible to JS (protect from XSS), use HTTPS in production.

Current demo uses Authorization header sent by frontend.

## Useful commands
- Restart backend:
  ```powershell
  uvicorn api.main:app --reload
  ```
- Recreate DB (dev):
  ```powershell
  python -c "from db.database import engine, Base; Base.metadata.drop_all(bind=engine); Base.metadata.create_all(bind=engine)"
  ```
- Check login via curl:
  ```powershell
  curl -i -X POST http://127.0.0.1:8000/user/login -H "Content-Type: application/json" -d "{\"email\":\"you@example.com\",\"password\":\"pass\"}"
  ```