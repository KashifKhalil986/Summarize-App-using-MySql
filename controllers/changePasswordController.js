const User = require("../models/user");
const bcrypt = require("bcrypt");

const changePassword = async (req, res) => {

  try {
    const { currentPassword, newPassword, confirmNewPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmNewPassword)
      return res.status(400).json({ error: "all fields are required" });

    if (newPassword !== confirmNewPassword)
      return res.status(400).json({ error: "new passwords do not match" });

    const user = await User.findByPk(req.user.userId);
    if (!user) return res.status(404).json({ error: "user not found" });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch)
      return res.status(401).json({ error: "current password is incorrect" });

    user.password = newPassword;
    await user.save();

    res.status(200).json({ message: "user password change successfully" });
  } catch (error) {
    res.status(500).json({ error: "server error" });
  }
};

module.exports = { changePassword };
