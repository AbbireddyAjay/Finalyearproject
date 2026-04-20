# Netlify Deployment Guide

This project is now ready for deployment on Netlify as a serverless application.

## 📋 Prerequisites

1. **GitHub Account** - Push your code to a GitHub repository
2. **Netlify Account** - Sign up at https://netlify.com
3. **Google Cloud Service Account** - Download the JSON key file from Google Cloud Console

## 🚀 Deployment Steps

### Step 1: Prepare Your Repository

```bash
# Make sure your changes are committed
git add .
git commit -m "Prepare for Netlify deployment"
git push origin main
```

### Step 2: Connect to Netlify

1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub account
4. Select your repository
5. Choose branch: `main` (or your default branch)

### Step 3: Configure Build Settings

In Netlify's project settings:
- **Build command:** `npm install`
- **Publish directory:** `public`
- **Functions directory:** `netlify/functions`

### Step 4: Set Environment Variables

1. Go to **Site settings** → **Build & Deploy** → **Environment**
2. Click "Edit variables"
3. Add new variable: `GOOGLE_APPLICATION_CREDENTIALS_JSON`
4. **Value:** Paste your entire Google service account JSON key (from servicekey.json)
   - Example format: `{"type":"service_account","project_id":"final-project-dnpt",...}`

### Step 5: Deploy

Netlify will automatically deploy when you push to GitHub. Monitor the deployment in the Netlify dashboard.

## 🌐 API Endpoints

After deployment, your API endpoints will be:

- **Chat:** `https://your-site-name.netlify.app/.netlify/functions/api/chat` (POST)
- **Health Check:** `https://your-site-name.netlify.app/.netlify/functions/api/health` (GET)

## 📝 Frontend Configuration

Update your `public/index.html` to point to the correct API URL:

```javascript
// Use this for Netlify production
const API_URL = '/.netlify/functions/api';

// Or for development
const API_URL = 'http://localhost:3000/api';
```

## 🔒 Security Checklist

- ✅ Service account key is in `.gitignore` (not committed to Git)
- ✅ Google credentials stored as environment variable (not in code)
- ✅ CORS headers properly configured
- ✅ Error messages don't expose sensitive information

## 🛠️ Local Testing

To test locally before deployment:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Run local development server
netlify dev

# Your site will be available at http://localhost:8888
```

## 📊 Monitoring

1. Check deployment logs in Netlify dashboard
2. Monitor function execution and performance
3. Set up notifications for deployment failures

## ❌ Troubleshooting

### Google credentials not found
- Verify `GOOGLE_APPLICATION_CREDENTIALS_JSON` is set in Netlify environment variables
- Ensure the entire JSON key is properly formatted as a single line

### CORS errors in browser
- Check that CORS headers are properly set in the function
- Verify your frontend is calling the correct API URL

### Function timeout
- Default timeout is 10 seconds; increase if needed in `netlify.toml`
- Optimize Dialogflow queries

### Database/Session issues
- Each Netlify Function invocation is stateless
- Store session data in external services (Firebase, MongoDB, etc.)

## 📚 Additional Resources

- [Netlify Functions Documentation](https://docs.netlify.com/functions/overview/)
- [Google Cloud Dialogflow](https://cloud.google.com/dialogflow/docs)
- [Express to Serverless Migration](https://docs.netlify.com/functions/overview/)
