import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  // Only allow POST requests
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed' });
  }

  // Set CORS headers
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  try {
    // Forward the request to n8n webhook
    const n8nResponse = await fetch(
      'https://resturantchat.app.n8n.cloud/webhook/76516ee5-67f1-4a1b-bb1b-fc3b6e9f4f36',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request.body),
      }
    );

    const data = await n8nResponse.json().catch(() => ({}));

    // Return the response from n8n
    return response.status(n8nResponse.status).json(data);
  } catch (error) {
    console.error('Error forwarding request to n8n:', error);
    return response.status(500).json({ 
      error: 'Failed to submit form. Please try again.' 
    });
  }
}

