# AIT College Website + Dialogflow Chatbot
## Complete Setup Guide

---

## 📁 Project Structure

```
dialogflow-backend/
├── server.js              ← Node.js backend (talks to Dialogflow)
├── package.json           ← Dependencies
├── servicekey.json        ← ⚠️ Your Google credential file (DO NOT SHARE)
├── .gitignore             ← Prevents key from being uploaded to GitHub
└── public/
    └── index.html         ← Complete college website with chatbot
```

---

## ⚠️ IMPORTANT: Revoke Your Exposed Key First

1. Go to: https://console.cloud.google.com/iam-admin/serviceaccounts?project=final-project-dnpt
2. Click service account → Keys tab
3. Delete key ID starting with: 9c0b8a2c1193
4. Click "Add Key" → Create new key → JSON → Download new file
5. Rename it to: servicekey.json

---

## 🚀 Setup Steps

### Step 1 — Install Node.js
Download from: https://nodejs.org (choose LTS version)

### Step 2 — Place your key file
Copy your downloaded servicekey.json into the project folder:
```
dialogflow-backend/servicekey.json
```

### Step 3 — Install dependencies
Open terminal in the dialogflow-backend folder and run:
```bash
npm install
```

### Step 4 — Start the server
```bash
npm start
```
You should see:
```
✅ AIT Dialogflow server running on http://localhost:3000
📡 Project: final-project-dnpt
💬 Chat endpoint: POST http://localhost:3000/api/chat
```

### Step 5 — Open the website
Visit: http://localhost:3000
The chatbot will now use your real Dialogflow agent!

---

## 🧪 Test the Chatbot API

Open a new terminal and run:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Tell me about admissions", "sessionId": "test-123"}'
```

Expected response:
```json
{
  "reply": "Your Dialogflow agent reply here...",
  "intent": "admissions.info",
  "confidence": 0.95
}
```

---

## 🌐 Deploy to Production (Free Options)

### Option A — Railway.app (Easiest)
1. Go to https://railway.app
2. Connect your GitHub repository
3. Add environment variable: GOOGLE_APPLICATION_CREDENTIALS=servicekey.json
4. Upload servicekey.json as a secret file
5. Railway gives you a public URL like: https://ait-bot.railway.app

### Option B — Render.com
1. Go to https://render.com
2. New Web Service → connect GitHub
3. Add servicekey.json contents as environment variable GOOGLE_CREDS_JSON
4. Update server.js to parse from env variable

### Option C — VPS / cPanel Hosting
1. Upload all files via FTP
2. Run: npm install && npm start
3. Use PM2 to keep server running: pm2 start server.js

---

## 🔒 Security Checklist

- [ ] servicekey.json is NOT in any public GitHub repo
- [ ] Add servicekey.json to .gitignore
- [ ] Old exposed key has been deleted from Google Cloud Console
- [ ] New key has been generated and placed in project folder
- [ ] CORS origin in server.js is set to your actual domain (not *)

---

## 📞 Support
College: Apex Institute of Technology
Email: admissions@aithyderabad.ac.in
Phone: +91-40-2345 6789
