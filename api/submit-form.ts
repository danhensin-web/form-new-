import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).send({ message: 'Only POST requests allowed' });
  }

  try {
    // 1. Initialize Auth
    const serviceAccountAuth = new JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'), // Fixes newline issues
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID as string, serviceAccountAuth);

    // 2. Load the Doc
    await doc.loadInfo();
    const sheet = doc.sheetsByIndex[0]; // Gets the first sheet

    // 3. Match your data to the Google Sheet Headers (Title Case)
    // We map your lowercase frontend keys to your Uppercase Sheet Headers
    const rows = {
      "Full Name": req.body.full_name,
      "Address": req.body.address,
      "City": req.body.city,
      "State": req.body.state,
      "Zip Code": req.body.zip_code,
      "School Email": req.body.school_email,
      "Alt Email": req.body.alt_email,
      "Phone": req.body.phone,
      "Bank Name": req.body.bank_name,
      "Gender": req.body.gender,
      "Age": req.body.age,
      "Occupation": req.body.occupation,
    };

    // 4. Append the row
    await sheet.addRow(rows);

    return res.status(200).json({ message: 'Success! Data added to Google Sheet.' });
  } catch (error: any) {
    console.error('Google Sheets Error:', error);
    return res.status(500).json({ error: error.message });
  }
}