import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  eventType?: string;
  eventDate?: string;
  guestCount?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service is not configured on the server." },
        { status: 500 }
      );
    }

    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const eventType = body.eventType?.trim() || "General Inquiry";
    const eventDate = body.eventDate?.trim() || "Not specified";
    const guestCount = body.guestCount?.trim() || "Not specified";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please provide your name, email address, and message." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);
    const toEmail =
      process.env.CONTACT_TO_EMAIL || "nompumelelomanana084@gmail.com";
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Lelo & Co. <onboarding@resend.dev>";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeEventType = escapeHtml(eventType);
    const safeEventDate = escapeHtml(eventDate);
    const safeGuestCount = escapeHtml(guestCount);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </head>
        <body style="margin:0;padding:0;background-color:#0b0909;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#f5ece8;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0b0909;padding:40px 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#141110;border:1px solid #2b211e;border-radius:16px;overflow:hidden;">
                  <tr>
                    <td style="padding:36px 36px 24px;border-bottom:1px solid #2b211e;text-align:center;">
                      <p style="margin:0 0 8px;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:#d99b8c;">
                        New Event Inquiry
                      </p>
                      <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:600;color:#f5ece8;">
                        LELO &amp; CO.
                      </h1>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:32px 36px;">
                      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                        <tr>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;width:36%;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#a38d86;">
                            Client Name
                          </td>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:15px;color:#f5ece8;font-weight:500;">
                            ${safeName}
                          </td>
                        </tr>
                        <tr>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#a38d86;">
                            Email
                          </td>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:15px;color:#d99b8c;">
                            <a href="mailto:${safeEmail}" style="color:#d99b8c;text-decoration:none;">${safeEmail}</a>
                          </td>
                        </tr>
                        <tr>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#a38d86;">
                            Phone
                          </td>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:15px;color:#f5ece8;">
                            ${safePhone}
                          </td>
                        </tr>
                        <tr>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#a38d86;">
                            Event Type
                          </td>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:15px;color:#f5ece8;">
                            ${safeEventType}
                          </td>
                        </tr>
                        <tr>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#a38d86;">
                            Event Date
                          </td>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:15px;color:#f5ece8;">
                            ${safeEventDate}
                          </td>
                        </tr>
                        <tr>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#a38d86;">
                            Guest Count
                          </td>
                          <td style="padding:10px 0;border-bottom:1px solid #231c1a;font-size:15px;color:#f5ece8;">
                            ${safeGuestCount}
                          </td>
                        </tr>
                      </table>

                      <div style="background-color:#0d0b0a;border:1px solid #2b211e;border-radius:12px;padding:20px;">
                        <p style="margin:0 0 10px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#d99b8c;">
                          Event Vision & Details
                        </p>
                        <p style="margin:0;font-size:15px;line-height:1.7;color:#f5ece8;">
                          ${safeMessage}
                        </p>
                      </div>

                      <p style="margin:28px 0 0;font-size:12px;color:#8c7770;text-align:center;">
                        Hit <strong>Reply</strong> directly to respond to ${safeName} at ${safeEmail}.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New ${eventType} Inquiry from ${name} — Lelo & Co.`,
      html,
      text: [
        `New Inquiry — Lelo & Co.`,
        ``,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Event Type: ${eventType}`,
        `Event Date: ${eventDate}`,
        `Guest Count: ${guestCount}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send inquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Something went wrong while sending your inquiry." },
      { status: 500 }
    );
  }
}
