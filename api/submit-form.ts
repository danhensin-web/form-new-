import type { VercelRequest, VercelResponse } from '@vercel/node';
import { google } from 'googleapis';

// Initialize Google Sheets API
const getGoogleSheetsClient = () => {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return google.sheets({ version: 'v4', auth });
};

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  // Set CORS headers
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  // Only allow POST requests
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed' });
  }

  // Validate environment variables
  if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY || !process.env.GOOGLE_SHEET_ID) {
    console.error('Missing required environment variables');
    return response.status(500).json({ 
      error: 'Server configuration error. Please contact support.' 
    });
  }

  try {
    const {
      full_name,
      address,
      city,
      state,
      zip_code,
      school_email,
      alt_email,
      phone,
      bank_name,
      gender,
      age,
      occupation,
    } = request.body;

    // Validate required fields
    if (!full_name || !address || !city || !state || !zip_code || 
        !school_email || !alt_email || !phone || !bank_name || 
        !gender || !age || !occupation) {
      return response.status(400).json({ 
        error: 'All fields are required' 
      });
    }

    // Get Google Sheets client
    const sheets = getGoogleSheetsClient();

    // Create timestamp
    const timestamp = new Date().toISOString();

    // Prepare row data (order must match header row in Google Sheet)
    const rowData = [
      timestamp,
      full_name,
      address,
      city,
      state,
      zip_code,
      school_email,
      alt_email,
      phone,
      bank_name,
      gender,
      age,
      occupation,
    ];

    // Append data to Google Sheet
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Sheet1!A:M', // Columns A through M (13 columns)
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [rowData],
      },
    });

    return response.status(200).json({ 
      success: true,
      message: 'Form submitted successfully' 
    });

  } catch (error) {
    console.error('Error submitting to Google Sheets:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    // Check for common Google API errors
    if (errorMessage.includes('PERMISSION_DENIED')) {
      return response.status(500).json({ 
        error: 'Permission denied. Please ensure the service account has access to the spreadsheet.' 
      });
    }
    
    if (errorMessage.includes('NOT_FOUND')) {
      return response.status(500).json({ 
        error: 'Spreadsheet not found. Please check the GOOGLE_SHEET_ID configuration.' 
      });
    }

    return response.status(500).json({ 
      error: `Failed to submit form: ${errorMessage}. Please try again.` 
    });
  }
}
