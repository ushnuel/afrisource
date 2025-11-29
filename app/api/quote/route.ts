import { NextResponse } from "next/server";
import { appendQuoteToSheet } from "@/lib/googleSheets";
import { Resend } from "resend";
import QuoteRequestEmail from "@/components/emails/QuoteRequestEmail";

// Initialize Resend only if key is available to prevent build errors
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("Received quote request:", body);

    // 1. Append to Google Sheet
    await appendQuoteToSheet(body);

    // 2. Send Email Notification via Resend
    if (resend) {
      try {
        await resend.emails.send({
          from: "AfriSource <onboarding@resend.dev>", // Use your verified domain in production
          to: "delivered@resend.dev", // Replace with your admin email
          subject: `New Quote Request: ${body.company}`,
          react: QuoteRequestEmail({
            name: body.name,
            company: body.company,
            email: body.email,
            whatsapp: body.whatsapp,
            commodity: body.commodity,
            quantity: body.quantity,
            shippingTerms: body.shippingTerms,
            message: body.message,
          }),
        });
        console.log("Email notification sent.");
      } catch (emailError) {
        console.error("Failed to send email:", emailError);
      }
    } else {
      console.warn("RESEND_API_KEY missing. Skipping email.");
    }

    return NextResponse.json({ success: true, message: "Quote received" });
  } catch (error) {
    console.error("Error processing quote:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
