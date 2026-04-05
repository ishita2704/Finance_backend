const asyncHandler = require('../utils/asyncHandler');

const me = asyncHandler(async (req, res) => {
  const u = req.user;
  res.json({
    id: u._id,
    email: u.email,
    fullName: u.fullName,
    role: u.role,
    isActive: u.isActive,
  });
});

module.exports = { me };
