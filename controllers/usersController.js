const User = require("../models/User");
const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password").lean();
  if (!users?.length) {
    return res.status(200).json({ message: "No users found" });
  }
  res.json(users);
};

module.exports = { getAllUsers };
