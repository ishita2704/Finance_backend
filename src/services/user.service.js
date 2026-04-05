const User = require('../models/User');
const ApiError = require('../utils/ApiError');

async function listUsers() {
  return User.find().sort({ createdAt: -1 }).lean();
}

async function getUserById(id) {
  const user = await User.findById(id).lean();
  if (!user) throw new ApiError(404, 'User not found');
  return user;
}

async function createUser(payload) {
  const email = payload.email.toLowerCase().trim();
  const exists = await User.findOne({ email });
  if (exists) throw new ApiError(409, 'Email already registered');
  const passwordHash = await User.hashPassword(payload.password);
  const user = await User.create({
    email,
    passwordHash,
    fullName: payload.fullName || '',
    role: payload.role,
    isActive: payload.isActive !== false,
  });
  return user.toObject();
}

async function updateUser(id, updates) {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found');

  if (updates.email) {
    const nextEmail = updates.email.toLowerCase().trim();
    const clash = await User.findOne({ email: nextEmail, _id: { $ne: id } });
    if (clash) throw new ApiError(409, 'Email already in use');
    user.email = nextEmail;
  }
  if (typeof updates.fullName === 'string') user.fullName = updates.fullName;
  if (updates.role) user.role = updates.role;
  if (typeof updates.isActive === 'boolean') user.isActive = updates.isActive;
  if (updates.password) {
    user.passwordHash = await User.hashPassword(updates.password);
  }
  await user.save();
  return user.toObject();
}

async function deactivateUser(id) {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found');
  user.isActive = false;
  await user.save();
  return { id: user._id, isActive: user.isActive };
}

module.exports = {
  listUsers,
  getUserById,
  createUser,
  updateUser,
  deactivateUser,
};
