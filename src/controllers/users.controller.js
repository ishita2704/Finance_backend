const userService = require('../services/user.service');
const asyncHandler = require('../utils/asyncHandler');

const list = asyncHandler(async (req, res) => {
  const users = await userService.listUsers();
  res.json({
    data: users.map((u) => ({
      id: u._id,
      email: u.email,
      fullName: u.fullName,
      role: u.role,
      isActive: u.isActive,
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
    })),
  });
});

const getById = asyncHandler(async (req, res) => {
  const user = await userService.getUserById(req.params.id);
  res.json({
    id: user._id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  });
});

const create = asyncHandler(async (req, res) => {
  const created = await userService.createUser(req.body);
  res.status(201).json({
    id: created._id,
    email: created.email,
    fullName: created.fullName,
    role: created.role,
    isActive: created.isActive,
  });
});

const update = asyncHandler(async (req, res) => {
  const updated = await userService.updateUser(req.params.id, req.body);
  res.json({
    id: updated._id,
    email: updated.email,
    fullName: updated.fullName,
    role: updated.role,
    isActive: updated.isActive,
  });
});

const deactivate = asyncHandler(async (req, res) => {
  const result = await userService.deactivateUser(req.params.id);
  res.json(result);
});

module.exports = { list, getById, create, update, deactivate };
