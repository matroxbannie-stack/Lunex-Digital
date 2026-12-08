import nodemailer from "nodemailer";

// NOTE: Config is read LAZILY (inside functions) so it works no matter when
// dotenv loads the .env file. This avoids the "SMTP not configured" bug that
// happens if this module is imported before dotenv.config() runs.

let cachedTransporter = null;

const getConfig = () => ({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number(process.env.SMTP_PORT) || 587,
  user: process.env.SMTP_USER,
  pass: process.env.SMTP_PASS,
});

const isConfigured = () => {
  const { user, pass } = getConfig();
  return !!user && !!pass;
};

const getTransporter = () => {
  if (cachedTransporter) return cachedTransporter;
  const { host, port, user, pass } = getConfig();
  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465, false for 587
    auth: { user, pass },
  });
  return cachedTransporter;
};

// Core send function
export const sendEmail = async ({ to, subject, html }) => {
  if (!isConfigured()) {
    console.log("\n📧 ───────── EMAIL (SMTP not configured) ─────────");
    console.log(`To:      ${to}`);
    console.log(`Subject: ${subject}`);
    console.log("Set SMTP_USER & SMTP_PASS in .env to send real emails.");
    console.log("─────────────────────────────────────────────────\n");
    return { previewOnly: true };
  }

  try {
    const info = await getTransporter().sendMail({
      from: `"${process.env.FROM_NAME || "Lunex Digital"}" <${
        process.env.FROM_EMAIL || process.env.SMTP_USER
      }>`,
      to,
      subject,
      html,
    });
    console.log(`✅ Email sent to ${to} (id: ${info.messageId})`);
    return info;
  } catch (err) {
    console.error(`❌ Email send failed to ${to}:`, err.message);
    throw err;
  }
};

// ---------- Branded HTML email template ----------
const baseTemplate = (title, body) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background:#0a0a16;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a16;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#12121f;border-radius:20px;overflow:hidden;border:1px solid rgba(124,58,237,0.25);">
          <tr>
            <td style="background:linear-gradient(135deg,#7c3aed,#06b6d4);padding:32px;text-align:center;">
              <div style="font-size:26px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">
                Lunex<span style="opacity:0.85;">.</span>
              </div>
              <div style="font-size:13px;color:rgba(255,255,255,0.85);margin-top:4px;">
                Full-Stack Web Development Agency
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:36px 32px;color:#cbd5e1;">
              <h1 style="margin:0 0 16px;font-size:22px;color:#ffffff;">${title}</h1>
              ${body}
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px;border-top:1px solid rgba(255,255,255,0.08);text-align:center;">
              <p style="margin:0;font-size:12px;color:#64748b;">
                © ${new Date().getFullYear()} Lunex Digital. All rights reserved.
              </p>
              <p style="margin:6px 0 0;font-size:12px;color:#475569;">
                If you didn't request this email, you can safely ignore it.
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

const otpBox = (otp) => `
  <div style="margin:24px 0;text-align:center;">
    <div style="display:inline-block;background:#0a0a16;border:1px solid rgba(124,58,237,0.4);border-radius:14px;padding:18px 28px;">
      <span style="font-size:34px;font-weight:800;letter-spacing:10px;color:#a78bfa;">${otp}</span>
    </div>
  </div>
`;

// ---------- Specific emails ----------
export const sendVerificationEmail = (to, name, otp) => {
  // Also log OTP to terminal for easy local testing
  console.log(`\n🔑 Verification code for ${to}: ${otp}\n`);
  return sendEmail({
    to,
    subject: "Verify your email · Lunex Digital",
    html: baseTemplate(
      `Welcome, ${name}! 👋`,
      `
        <p style="margin:0 0 8px;line-height:1.6;">
          Thanks for signing up with <b style="color:#fff;">Lunex Digital</b>.
          Use the verification code below to confirm your email address:
        </p>
        ${otpBox(otp)}
        <p style="margin:0;line-height:1.6;color:#94a3b8;font-size:14px;">
          This code expires in <b style="color:#cbd5e1;">10 minutes</b>.
        </p>
      `
    ),
  });
};

export const sendResetEmail = (to, name, otp) => {
  console.log(`\n🔑 Password reset code for ${to}: ${otp}\n`);
  return sendEmail({
    to,
    subject: "Reset your password · Lunex Digital",
    html: baseTemplate(
      "Password Reset Request 🔒",
      `
        <p style="margin:0 0 8px;line-height:1.6;">
          Hi ${name}, we received a request to reset your password.
          Use the code below to continue:
        </p>
        ${otpBox(otp)}
        <p style="margin:0;line-height:1.6;color:#94a3b8;font-size:14px;">
          This code expires in <b style="color:#cbd5e1;">10 minutes</b>.
          If you didn't request this, please ignore this email.
        </p>
      `
    ),
  });
};

export const sendWelcomeEmail = (to, name) =>
  sendEmail({
    to,
    subject: "Your account is ready 🎉 · Lunex Digital",
    html: baseTemplate(
      `You're all set, ${name}! 🎉`,
      `
        <p style="margin:0 0 8px;line-height:1.6;">
          Your email has been verified and your account is now active.
          Welcome to the Lunex Digital family!
        </p>
        <p style="margin:16px 0 0;line-height:1.6;color:#94a3b8;font-size:14px;">
          Ready to start a project? Just log in and book your dream website.
        </p>
      `
    ),
  });
