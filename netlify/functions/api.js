const { GoogleAuth } = require('google-auth-library');
const { SessionsClient } = require('@google-cloud/dialogflow');

// ── Dialogflow configuration ────────────────────────────────────
const PROJECT_ID = 'final-project-dnpt';
const LANGUAGE_CODE = 'en';

// Parse Google credentials from environment variable
const getGoogleCredentials = () => {
  const credentialsJson = process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON;
  if (!credentialsJson) {
    throw new Error('GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable is not set');
  }
  return JSON.parse(credentialsJson);
};

// Create Dialogflow session client with credentials
const createSessionClient = () => {
  const credentials = getGoogleCredentials();
  return new SessionsClient({
    credentials: credentials,
    projectId: PROJECT_ID,
  });
};

// ── Netlify Function Handler ────────────────────────────────────
exports.handler = async (event, context) => {
  // Set CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ message: 'CORS OK' }),
    };
  }

  const path = event.path;

  // ── Health check endpoint ─────────────────────────────────────
  if (path === '/.netlify/functions/api/health' || path === '/api/health') {
    if (event.httpMethod === 'GET') {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          status: 'ok',
          project: PROJECT_ID,
          timestamp: new Date().toISOString(),
        }),
      };
    }
  }

  // ── Chat endpoint ────────────────────────────────────────────
  if (path === '/.netlify/functions/api/chat' || path === '/api/chat') {
    if (event.httpMethod === 'POST') {
      try {
        const { message, sessionId } = JSON.parse(event.body || '{}');

        if (!message || !sessionId) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ error: 'message and sessionId are required' }),
          };
        }

        const sessionClient = createSessionClient();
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

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({
            reply: result.fulfillmentText || "I'm not sure how to answer that. Please call us at +91-40-2345 6789.",
            intent: result.intent?.displayName || 'Default Fallback Intent',
            confidence: result.intentDetectionConfidence,
          }),
        };
      } catch (error) {
        console.error('Dialogflow error:', error.message);
        return {
          statusCode: 500,
          headers,
          body: JSON.stringify({
            error: 'Dialogflow error',
            details: error.message,
          }),
        };
      }
    }
  }

  // 404 for unknown routes
  return {
    statusCode: 404,
    headers,
    body: JSON.stringify({ error: 'Not Found' }),
  };
};
