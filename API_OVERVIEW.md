# API Overview

Routes configured in `automation_project/urls.py`:

- `GET /health/` — Health check endpoint
- `/admin/` — Django Admin interface
- `/api/competitor/` — Competitor intelligence endpoints (`competitor.urls`)
- `/api/email/` — Email inbox, drafting, and sending (`email_bot.urls`)
- `/api/content/` — AI content generation (`content_gen.urls`)
- `/api/dashboard/` — Dashboard metrics and summaries (`dashboard.urls`)
- `/api/teams/` — Team members and activity tracking (`teams.urls`)
