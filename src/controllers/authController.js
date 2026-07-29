const User = require("../models/User");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");
const { createAndSaveOTP, verifyOTPCode } = require("../services/authService");
const { sendVerificationOTPEmail, sendForgotPasswordOTPEmail } = require("../services/emailService");

const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "All fields (name, email, password) are required");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, "User with this email already exists");
  }

  const user = await User.create({
    name,
    email,
    password,
    role: role || "volunteer"
  });

  // Generate Email Verification OTP
  const otp = await createAndSaveOTP(email, "email_verification");
  await sendVerificationOTPEmail(email, name, otp);

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  user.refreshToken = refreshToken;
  await user.save();

  const createdUser = await User.findById(user._id);

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { user: createdUser, accessToken, refreshToken },
        "User registered successfully. Verification OTP sent to email."
      )
    );
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email }).select("+password +refreshToken");
  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  const isPasswordValid = await user.matchPassword(password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password");
  }

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  user.refreshToken = refreshToken;
  await user.save();

  const loggedInUser = await User.findById(user._id);

  return res.status(200).json(
    new ApiResponse(
      200,
      { user: loggedInUser, accessToken, refreshToken },
      "Logged in successfully"
    )
  );
});

const verifyEmailOTP = asyncHandler(async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    throw new ApiError(400, "Email and OTP are required");
  }

  const isValid = await verifyOTPCode(email, otp, "email_verification");
  if (!isValid) {
    throw new ApiError(400, "Invalid or expired OTP code");
  }

  const user = await User.findOne({ email });
  if (user) {
    user.isVerified = true;
    await user.save();
  }

  return res.status(200).json(
    new ApiResponse(200, null, "Email verified successfully")
  );
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    throw new ApiError(400, "Email is required");
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, "User with given email does not exist");
  }

  const otp = await createAndSaveOTP(email, "forgot_password");
  await sendForgotPasswordOTPEmail(email, otp);

  return res.status(200).json(
    new ApiResponse(200, null, "Password reset OTP sent to your email")
  );
});

const resetPassword = asyncHandler(async (req, res) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    throw new ApiError(400, "Email, OTP, and new password are required");
  }

  const isValid = await verifyOTPCode(email, otp, "forgot_password");
  if (!isValid) {
    throw new ApiError(400, "Invalid or expired OTP code");
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  user.password = newPassword;
  await user.save();

  return res.status(200).json(
    new ApiResponse(200, null, "Password reset successfully. You can now login.")
  );
});

const getSession = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, { user: req.user }, "Active session retrieved")
  );
});

const logout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $unset: { refreshToken: 1 } });

  return res.status(200).json(
    new ApiResponse(200, null, "Logged out successfully")
  );
});

module.exports = {
  register,
  login,
  verifyEmailOTP,
  forgotPassword,
  resetPassword,
  getSession,
  logout
};
