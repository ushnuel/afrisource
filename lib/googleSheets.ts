import { GoogleSpreadsheet } from "google-spreadsheet";
import { JWT } from "google-auth-library";

// Config variables
const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;
const GOOGLE_CLIENT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY;

export async function appendQuoteToSheet(data: {
  name: string;
  company: string;
  email: string;
  whatsapp: string;
  commodity: string;
  quantity: string;
  shippingTerms: string;
  message: string;
}) {
  if (!SPREADSHEET_ID || !GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY) {
    console.warn("Google Sheets credentials missing. Skipping sheet update.");
    return;
  }

  try {
    const serviceAccountAuth = new JWT({
      email: GOOGLE_CLIENT_EMAIL,
      key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const doc = new GoogleSpreadsheet(SPREADSHEET_ID, serviceAccountAuth);

    await doc.loadInfo();

    const sheet = doc.sheetsByIndex[0]; // Use the first sheet

    await sheet.addRow({
      Date: new Date().toISOString(),
      Name: data.name,
      Company: data.company,
      Email: data.email,
      WhatsApp: data.whatsapp,
      Commodity: data.commodity,
      Quantity: data.quantity,
      Shipping: data.shippingTerms,
      Message: data.message,
    });

    console.log("Successfully added row to Google Sheet");
  } catch (error) {
    console.error("Error appending to Google Sheet:", error);
    // Don't throw error to avoid failing the user request if just the sheet fails
  }
}
