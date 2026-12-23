const express = require("express");
const router = express.Router();
const User = require("../models/User");

function generatePassword() {
  return Math.random().toString(36).slice(-8);
}

router.post("/register", async (req, res) => {
  const { email } = req.body;

  let user = await User.findOne({ email });
  if (user) {
    return res.status(400).json({ message: "Email already registered" });
  }

  const password = generatePassword();

  user = new User({
    email,
    password,
  });

  await user.save();

  console.log("EMAIL:", email);
  console.log("PASSWORD:", password);

  res.json({ message: "Password sent to your email" });
});

module.exports = router;
