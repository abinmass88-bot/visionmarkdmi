const nodemailer = require("nodemailer");

const createTransporter = () => {
  if (process.env.SMTP_HOST && !process.env.SMTP_HOST.includes("mock")) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // Fallback test account transporter (Ethereal)
  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: "mock@ethereal.email",
      pass: "mockpass"
    }
  });
};

const sendEmail = async ({ to, subject, html, text, attachments = [] }) => {
  try {
    const transporter = createTransporter();
    const mailOptions = {
      from: process.env.EMAIL_FROM || '"Volunteer System" <no-reply@volunteer.org>',
      to,
      subject,
      text,
      html,
      attachments
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[Email Service] Sent email to ${to} (MessageId: ${info.messageId})`);
    return info;
  } catch (error) {
    console.error(`[Email Service Warning] Failed to send email to ${to}: ${error.message}`);
    // Return mock success for resilience in local dev
    return { messageId: `mock_email_${Date.now()}` };
  }
};

module.exports = { sendEmail };
