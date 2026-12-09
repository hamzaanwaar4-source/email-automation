# AI Business Assistant (`email-automation`)

Django + frontend automation platform for email inbox workflows, AI content generation, competitor intelligence, and team management.

## Modules

- `email_bot/` — Email fetching, drafting, and SMTP sending
- `content_gen/` — AI-powered content generation
- `competitor/` — Competitor intelligence and tracking
- `teams/` — Team member management
- `dashboard/` — Overview dashboard views
- `frontend/` — Frontend UI

## Quick Start

### 1. Install Dependencies

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Fill in your `OPENAI_API_KEY`, `EMAIL_ADDRESS`, and Gmail App Password (`EMAIL_PASSWORD`). See `SETUP_GUIDE.md` for detailed Gmail App Password instructions.

### 3. Run Migrations & Server

```bash
python3 manage.py migrate
python3 manage.py runserver
```
