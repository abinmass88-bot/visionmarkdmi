const { sendEmail } = require("../config/nodemailer");

const sendVerificationOTPEmail = async (email, name, otp) => {
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2>Welcome to Volunteer Hub, ${name}!</h2>
      <p>Please verify your email address using the One-Time Password (OTP) below:</p>
      <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 4px; color: #4F46E5;">
        ${otp}
      </div>
      <p>This code will expire in 10 minutes.</p>
    </div>
  `;
  return await sendEmail({ to: email, subject: "Verify Your Email - Volunteer Hub", html });
};

const sendForgotPasswordOTPEmail = async (email, otp) => {
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2>Password Reset Request</h2>
      <p>We received a request to reset your password. Your OTP code is:</p>
      <div style="background: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 4px; color: #EF4444;">
        ${otp}
      </div>
      <p>This code will expire in 10 minutes. If you did not request this, please ignore this email.</p>
    </div>
  `;
  return await sendEmail({ to: email, subject: "Password Reset OTP - Volunteer Hub", html });
};

const sendCertificateNotificationEmail = async (email, userName, eventTitle, pdfBuffer, certNumber) => {
  const html = `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2>Congratulations ${userName}! 🎉</h2>
      <p>Thank you for participating in <strong>${eventTitle}</strong>!</p>
      <p>Your official Certificate of Appreciation has been issued and is attached to this email.</p>
      <p><strong>Certificate ID:</strong> ${certNumber}</p>
    </div>
  `;

  const attachments = [
    {
      filename: `Certificate_${certNumber}.pdf`,
      content: pdfBuffer,
      contentType: "application/pdf"
    }
  ];

  return await sendEmail({
    to: email,
    subject: `Certificate of Appreciation - ${eventTitle}`,
    html,
    attachments
  });
};

module.exports = {
  sendVerificationOTPEmail,
  sendForgotPasswordOTPEmail,
  sendCertificateNotificationEmail
};
