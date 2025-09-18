const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

const registerAuth = async (req, res) => {
  try {
    const { email,password,confirmPassword,name } =req.body;

    if (!email || !password || !confirmPassword)
      return res.status(400).json({ error: "all fields are required" });

    if (password !== confirmPassword)
      return res.status(400).json({ error: "passwords do not match" });

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser)
      return res.status(400).json({ error: "email already registered" });

    const user = await User.create({ name, email, password });

    const { password: _, ...userWithoutPassword } = user.toJSON();
    res.status(200).json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const loginAuth = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });

    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "invalid credentials" });

      const payload = {
          userId: user.id,
          email: user.email
        };
    
        const token = jwt.sign(payload, JWT_SECRET);
   

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { registerAuth, loginAuth };
