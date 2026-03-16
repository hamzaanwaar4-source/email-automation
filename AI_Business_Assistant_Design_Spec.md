# AI Business Assistant – Professional Project Design Spec

## 1. Project Overview
**Name:** AI Business Assistant (Pro Version)  
**Pitch:** A single, all-in-one platform that automates email responses, generates marketing content, and monitors competitor activity using advanced AI.  
**Target Architecture:** Modular Monolith (for simplicity and deployment ease) or Microservices (for scalability). We will use a **Modular Monolith** structure with FastAPI for the backend and Streamlit/React for the frontend dashboard.

---

## 2. System Architecture

This diagram illustrates how the three core modules interact with the backend and external services.

```mermaid
graph TD
    subgraph "External Services"
        Gmail[Gmail / Outlook (IMAP/SMTP)]
        OpenAI[OpenAI GPT-4 API]
        Social[Social Media APIs (LinkedIn, Twitter)]
        CompSites[Competitor Websites]
    end

    subgraph "AI Business Assistant Core (FastAPI)"
        API[FastAPI Backend Gateway]
        
        subgraph "Modules"
            EmailMod[Email Automation Module]
            ContentMod[Content Generator Module]
            CompMod[Competitor Intel Module]
        end
        
        DB[(PostgreSQL / SQLite Database)]
        Scheduler[Task Scheduler (APScheduler / Celery)]
    end

    subgraph "Frontend"
        Dash[Streamlit / React Dashboard]
    end

    %% Connections
    Gmail <-->|Fetch & Send| EmailMod
    OpenAI <-->|Generate Text| ContentMod
    OpenAI <-->|Draft Responses| EmailMod
    Social <-->|Post Content| ContentMod
    CompSites -->|Scrape Data| CompMod
    
    EmailMod <--> API
    ContentMod <--> API
    CompMod <--> API
    
    API <--> DB
    Scheduler -->|Trigger Routine Tasks| API
    API <--> Dash
```

---

## 3. Visual UI Layout & Design

### **Dashboard Concept (Pro Trend: Dark Mode & Glassmorphism)**

The UI is designed to be a "Command Center" for the business owner.

**Theme:** Dark mode (Midnight Blue / Charcoal background) with neon accents (Cyan for Emails, Purple for Content, Orange for Competitors).

#### **Wireframe Layout**

**A. Sidebar Navigation (Left Panel)**
- **Logo:** "AI BizAssist" (Top Left)
- **Menu Items:**
  - 🏠 **Dashboard** (Overview)
  - 📩 **Inbox Assistant** (Email Automation)
  - 📝 **Content Studio** (Blog & Social)
  - 🕵️ **Market Watch** (Competitor Intel)
  - ⚙️ **Settings** (API Keys, Schedules)
- **Status:** "System Active" (Green Indicator)

**B. Main Dashboard Area (Center)**

1.  **Top Row: Key Metrics (Cards)**
    - *Emails Processed Today:* **127** (Values in Green)
    - *Pending Drafts:* **5** (Click to Review)
    - *Competitor Alerts:* **2 New** (Price Drop Detected!)

2.  **Middle Row: Activity Feeds (Split View)**
    - **Left Widget (Email):** "Recent Incoming" list.  
      *Format:* [Sender Name] - [Subject] - [AI Suggestion Status]  
      *Action:* "Approve Reply" button.
    - **Right Widget (Implementation):** "Content Calendar".  
      *Visual:* A mini calendar showing upcoming posts for the week.

3.  **Bottom Row: Market Intelligence**
    - **Chart:** Line graph showing "Competitor Price Trends" over the last 30 days.
    - **Footer:** "Last sync: 2 mins ago".

---

## 4. Professional Folder Structure

This structure is designed for scalability, maintainability, and clean separation of concerns.

```text
ai_business_assistant/
│
├── .env                        # Environment variables (API Keys, DB URL) - Gitignored
├── .gitignore                  # Git ignore rules
├── README.md                   # Professional Setup Guide
├── requirements.txt            # Python dependencies
├── main.py                     # Entry point for the application
│
├── app/                        # Main Application Package
│   ├── __init__.py
│   ├── config.py               # Configuration settings (Dark mode togs, API timeouts)
│   ├── database.py             # Database connection & session management
│   │
│   ├── core/                   # Core Utilities
│   │   ├── __init__.py
│   │   ├── ai_client.py        # Centralized OpenAI Wrapper
│   │   └── scheduler.py        # Background task scheduler
│   │
│   ├── modules/                # The 3 Main Feature Modules
│   │   ├── __init__.py
│   │   │
│   │   ├── email_bot/          # 1. Email Automation
│   │   │   ├── __init__.py
│   │   │   ├── service.py      # IMAP/SMTP logic
│   │   │   ├── analyzer.py     # Email intent classification
│   │   │   └── router.py       # API Routes for Email
│   │   │
│   │   ├── content_gen/        # 2. Content Generator
│   │   │   ├── __init__.py
│   │   │   ├── generator.py    # Blog/Social post generation logic
│   │   │   ├── templates.py    # Prompt templates for different tones
│   │   │   └── router.py       # API Routes for Content
│   │   │
│   │   └── competitor_intel/   # 3. Competitor Analysis
│   │       ├── __init__.py
│   │       ├── scraper.py      # Selenium / BeautifulSoup Scrapers
│   │       ├── analyzer.py     # Price comparison & sentiment analysis
│   │       └── router.py       # API Routes for Intel
│   │
│   └── models/                 # Database Models (SQLAlchemy)
│       ├── __init__.py
│       ├── email.py            # UserEmail, AIResponse
│       ├── content.py          # BlogPost, SocialPost
│       └── competitor.py       # CompetitorProduct, PriceHistory
│
└── ui/                         # Frontend / Dashboard (Streamlit or React)
    ├── dashboard.py            # Main Dashboard Entry
    ├── components/             # Reusable UI Components
    │   ├── email_card.py
    │   ├── chart_widget.py
    │   └── sidebar.py
    └── assets/                 # CSS, Images, Logos
```

## 5. Technology Stack & Justification

| Component | Choice | Reason for "Pro" Status |
| :--- | :--- | :--- |
| **Backend** | **FastAPI** (Python) | High performance, auto-generated Swagger docs, async support for specific AI & scraping tasks. |
| **Database** | **PostgreSQL** | Robust relational data handling (far better than SQLite for production). |
| **AI LLM** | **OpenAI GPT-4o** | Best-in-class reasoning for complex email replies and creative content. |
| **Web Scraping** | **Playwright** | More reliable than Selenium for modern dynamic websites (handling JS rendering). |
| **Frontend** | **Streamlit** | Rapid development of data-heavy dashboards. (Alternative: Next.js for a consumer-facing SaaS). |
| **Task Queue** | **Celery + Redis** | Essential for handling background tasks like "Scrape every 24h" or "Process 100 emails". |

## 6. Implementation Roadmap

### **Phase 1: Foundation (Days 1-2)**
1.  Initialize Git repo & Virtual Env.
2.  Set up FastAPI project structure & PostgreSQL DB.
3.  Implement basic Authentication (OAuth2).

### **Phase 2: The Core Modules (Days 3-5)**
4.  **Email:** Connect IMAP, fetch emails, test GPT-4 classification.
5.  **Content:** Create prompt templates, build the "Generate" API endpoint.
6.  **Competitor:** precise writing of 1 scraper for a demo site (e.g., Amazon product page).

### **Phase 3: The Dashboard (Days 6-7)**
7.  Build Streamlit UI.
8.  Connect UI to Backend APIs.
9.  Add Charts (Plotly/Altair) for visual impact.

### **Phase 4: Polish & Deploy (Day 8+)**
10. Add "Loading..." spinners and specialized error handling.
11. Dockerize the application (`Dockerfile`, `docker-compose.yml`).
12. Deploy to a cloud VPS (e.g., DigitalOcean, Render).
