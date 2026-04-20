const express = require('express');
const { GoogleAuth } = require('google-auth-library');
const { SessionsClient } = require('@google-cloud/dialogflow');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors()); // In production, replace with: cors({ origin: 'https://yourdomain.com' })

// ── Serve the college website frontend ──────────────────────────
app.use(express.static(path.join(__dirname, 'public')));

// ── Dialogflow config ────────────────────────────────────────────
const PROJECT_ID = 'final-project-dnpt';
const LANGUAGE_CODE = 'en';

// Point to your service account key file (keep this file on your server ONLY)
process.env.GOOGLE_APPLICATION_CREDENTIALS = path.join(__dirname, 'servicekey.json');

const sessionClient = new SessionsClient();

// ── Chat endpoint ────────────────────────────────────────────────
app.post('/api/chat', async (req, res) => {
  const { message, sessionId } = req.body;

  if (!message || !sessionId) {
    return res.status(400).json({ error: 'message and sessionId are required' });
  }

  try {
    const sessionPath = sessionClient.projectAgentSessionPath(PROJECT_ID, sessionId);

    const request = {
      session: sessionPath,
      queryInput: {
        text: {
          text: message,
          languageCode: LANGUAGE_CODE,
        },
      },
    };

    const [response] = await sessionClient.detectIntent(request);
    const result = response.queryResult;

    res.json({
      reply: result.fulfillmentText || "I'm not sure how to answer that. Please call us at +91-40-2345 6789.",
      intent: result.intent?.displayName || 'Default Fallback Intent',
      confidence: result.intentDetectionConfidence,
    });

  } catch (error) {
    console.error('Dialogflow error:', error.message);
    res.status(500).json({ error: 'Dialogflow error', details: error.message });
  }
});

// ── Health check ─────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', project: PROJECT_ID, timestamp: new Date().toISOString() });
});

// ── Start server ─────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ AIT Dialogflow server running on http://localhost:${PORT}`);
  console.log(`📡 Project: ${PROJECT_ID}`);
  console.log(`💬 Chat endpoint: POST http://localhost:${PORT}/api/chat`);
});
