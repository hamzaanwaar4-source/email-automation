# AI Business Assistant - Real-Time Setup Guide

To enable **real-time functionality** (sending emails, scraping data, generating AI content), you must configure your environment variables.

## 1. Edit the `.env` file
Open the `.env` file in the project root and add your actual credentials.

```ini
# OpenAI API Key (Required for AI content and drafts)
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Email Configuration (Required for Sending & Fetching)
# Use your full Gmail address
EMAIL_ADDRESS=velissa44@gmail.com

# SECURITY NOTE: Do NOT use your regular Gmail password.
# You MUST use an "App Password".
# 1. Go to Google Account > Security > 2-Step Verification
# 2. Scroll to "App passwords" > Create New (Select "Mail" and "Mac")
# 3. Copy the 16-character code into the field below:
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx

# SMTP Server (Default is Gmail)
SMTP_SERVER=smtp.gmail.com
```

## 2. Real-Time Features Enabled
Once these are set, the dashboard will automatically switch from "Mock Mode" to "Real Mode":

*   **Email Inbox**: Will fetch the last 5 real emails from your `velissa44@gmail.com` inbox.
*   **Email Sending**: The "Send Now" button will dispatch actual emails via Gmail SMTP.
*   **Content Gen**: Will call GPT-3.5 to generate unique blogs and social posts.
*   **Competitor Intel**: Will actually visit the URLs you enter and scrape pricing data.

## 3. Restart
After saving `.env`, you may need to restart the backend terminal for changes to take effect:
`Ctrl+C` then `python3 manage.py runserver`
