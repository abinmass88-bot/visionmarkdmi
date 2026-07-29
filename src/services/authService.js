const crypto = require("crypto");
const OTP = require("../models/OTP");

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const createAndSaveOTP = async (email, purpose) => {
  // Delete existing OTPs for email and purpose
  await OTP.deleteMany({ email, purpose });
  const otpCode = generateOTP();
  await OTP.create({
    email,
    otp: otpCode,
    purpose
  });
  return otpCode;
};

const verifyOTPCode = async (email, otpCode, purpose) => {
  const record = await OTP.findOne({ email, otp: otpCode, purpose });
  if (!record) {
    return false;
  }
  await OTP.deleteOne({ _id: record._id });
  return true;
};

module.exports = {
  generateOTP,
  createAndSaveOTP,
  verifyOTPCode
};
