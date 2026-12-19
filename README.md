# PlacementPro v2 — Flask Backend

Intelligent Placement Tracking & Preparation System  
**Full-stack**: Flask + Jinja2 + localStorage + Chart.js

---

## 📁 Project Structure

```
placementpro/
├── app.py                  ← Flask routes, auth, API endpoints
├── config.py               ← Secret key, session config
├── requirements.txt        ← Flask, Werkzeug
│
├── templates/
│   ├── base.html           ← Master layout (CDN imports, toast, modal)
│   ├── base_app.html       ← Protected page shell (sidebar + topbar)
│   ├── index.html          ← Landing page
│   ├── login.html          ← Login form (password toggle, Enter key)
│   ├── register.html       ← Register form (validation, Enter key)
│   ├── dashboard.html      ← KPIs, charts, score, suggestions
│   ├── applications.html   ← CRUD + filter + search
│   ├── preparation.html    ← Prep session CRUD
│   ├── practice.html       ← Practice Tests (Aptitude + Technical)
│   ├── interviews.html     ← Interview records CRUD
│   ├── reminders.html      ← Reminder CRUD
│   ├── profile.html        ← Profile settings + data export
│   ├── 404.html
│   └── 500.html
│
└── static/
    ├── css/
    │   └── style.css       ← Full design system (dark theme + .pt-* classes)
    └── js/
        ├── app.js          ← Core logic: CRUD, modals, render fns, auth
        └── practice.js     ← Practice Test engine + 60-question bank
```

---

## 🚀 Setup & Run

```bash
# 1. Clone / extract the project
cd placementpro

# 2. Create virtual environment
python -m venv venv
source venv/bin/activate        # Linux/macOS
# venv\Scripts\activate         # Windows

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run the server
python app.py

# 5. Open in browser
# http://localhost:5000
```

> **No database required.** All data is stored in the browser's `localStorage`.

---

## 🔐 Auth Flow

| Step | Where | What happens |
|------|-------|--------------|
| Register | Client JS | Validates input, calls `/api/hash-password` |
| Hash | Flask API | `generate_password_hash` (pbkdf2:sha256) |
| Store | localStorage | User object with `password_hash` saved |
| Login | Client JS | Calls `/api/verify-password` with hash |
| Session | Flask | `session['user_email']` set, cookie issued |
| Guard | `@login_required` | Every protected route checks Flask session |

---

## 🛣️ Routes

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/` | No | Landing page |
| GET/POST | `/register` | No | Registration |
| GET/POST | `/login` | No | Login |
| GET | `/logout` | Yes | Clear session |
| GET | `/dashboard` | Yes | Main dashboard |
| GET | `/applications` | Yes | Application tracking |
| GET | `/preparation` | Yes | Prep log |
| GET | `/practice` | Yes | Practice Tests |
| GET | `/interviews` | Yes | Interview records |
| GET | `/reminders` | Yes | Reminders |
| GET/POST | `/profile` | Yes | Profile + export |
| POST | `/api/hash-password` | No | Hash a password |
| POST | `/api/verify-password` | No | Verify password vs hash |
| GET | `/api/session` | No | Current session state |
| POST | `/api/export` | Yes | Export data as JSON/CSV |

---

## ✨ Features

- **Application Tracking** — CRUD with status filter + search
- **Preparation Logs** — Category scores (Aptitude, Technical, HR)
- **Practice Tests** — 30 Aptitude + 30 Technical MCQs, timed, shuffled
- **Interview Records** — Track rounds, calculate conversion rate
- **Reminders** — Date/time reminders shown on dashboard
- **Readiness Score** — Weighted algorithm (0–100)
- **Smart Suggestions** — 8 rule-based personalized recommendations
- **6 Charts** — Score gauge, app status, prep categories, interview rate
- **Profile Page** — Update name, export JSON/CSV, clear data
- **Responsive** — Works on mobile, tablet, desktop

---

## 🔧 Production Deployment

```bash
# Set a strong secret key
export PP_SECRET_KEY="your-very-long-random-secret-key"
export FLASK_ENV="production"

# Use gunicorn
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:8000 app:app
```

---

## 📝 Notes

- Data lives in `localStorage` — no MySQL/database setup needed
- Clearing browser storage resets all records
- Multiple users are supported (each scoped by email key)
- Practice test scores auto-save to Prep Logs (affects Readiness Score)
