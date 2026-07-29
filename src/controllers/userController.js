const User = require("../models/User");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");
const { uploadToCloudinary } = require("../config/cloudinary");

const getProfile = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, req.user, "User profile fetched successfully")
  );
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, bio, skills } = req.body;

  const user = await User.findById(req.user._id);

  if (name) user.name = name;
  if (bio !== undefined) user.bio = bio;
  if (skills) user.skills = Array.isArray(skills) ? skills : skills.split(",").map((s) => s.trim());

  if (req.file) {
    const uploadResult = await uploadToCloudinary(req.file.buffer, "avatars");
    user.avatar = uploadResult.secure_url;
  }

  await user.save();

  return res.status(200).json(
    new ApiResponse(200, user, "Profile updated successfully")
  );
});

const getAllUsers = asyncHandler(async (req, res) => {
  const { role, page = 1, limit = 10 } = req.query;
  const query = {};
  if (role) query.role = role;

  const users = await User.find(query)
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  const total = await User.countDocuments(query);

  return res.status(200).json(
    new ApiResponse(200, { users, total, page: Number(page), limit: Number(limit) }, "Users list retrieved")
  );
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return res.status(200).json(
    new ApiResponse(200, user, "User details retrieved")
  );
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  await User.findByIdAndDelete(req.params.id);

  return res.status(200).json(
    new ApiResponse(200, null, "User deleted successfully")
  );
});

module.exports = {
  getProfile,
  updateProfile,
  getAllUsers,
  getUserById,
  deleteUser
};
