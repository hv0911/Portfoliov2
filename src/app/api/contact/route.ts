import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check for Resend API key
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      // Fallback: log the message (development mode)
      console.warn(
        "[Contact] No RESEND_API_KEY configured. Message logged:",
        { name, email, subject }
      );
      return NextResponse.json({
        success: true,
        message: "Message received (email delivery not configured)",
      });
    }

    // Send email via Resend
    const { Resend } = await import("resend");
    const resend = new Resend(resendApiKey);

    const { data: emailData, error: emailError } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL || "hv091101@gmail.com",
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #18181b; border-bottom: 2px solid #6366f1; padding-bottom: 12px;">
            New Contact Form Submission
          </h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #71717a; width: 100px;">Name</td>
              <td style="padding: 8px 0; color: #18181b; font-weight: 500;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a;">Email</td>
              <td style="padding: 8px 0; color: #18181b; font-weight: 500;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #71717a;">Subject</td>
              <td style="padding: 8px 0; color: #18181b; font-weight: 500;">${subject}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding: 16px; background: #f4f4f5; border-radius: 8px;">
            <p style="color: #71717a; margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
            <p style="color: #18181b; margin: 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
          </div>
        </div>
      `,
    });

    if (emailError) {
      console.error("[Contact] Resend API error:", emailError);
      return NextResponse.json(
        { error: "Failed to send email", details: emailError.message },
        { status: 500 }
      );
    }

    console.log("[Contact] Email sent successfully:", emailData?.id);
    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("[Contact] Error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
