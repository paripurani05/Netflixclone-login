import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// ==============================
// TEMP DATABASE (IN MEMORY)
// ==============================
const users = {}; 
// example:
// users[email] = password;

// ==============================
// PASSWORD GENERATOR
// ==============================
function generatePassword() {
  return Math.random().toString(36).slice(-8);
}

// ==============================
// REGISTER EMAIL (HERO PAGE)
// ==============================
app.post("/api/auth/register", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.json({
      success: false,
      message: "Email is required"
    });
  }

  // generate password
  const password = generatePassword();

  // save user
  users[email] = password;

  console.log("📧 Email received:", email);
  console.log("🔐 Generated password:", password);

  res.json({
    success: true
  });
});

// ==============================
// SEND PASSWORD (FINISH SETUP)
// ==============================
app.post("/api/auth/send-password", (req, res) => {
  const { email } = req.body;

  if (!email || !users[email]) {
    return res.json({
      success: false,
      message: "Email not found"
    });
  }

  console.log("📨 Sending password to:", email);
  console.log("🔑 Password:", users[email]);

  // (Here you can add nodemailer later)

  res.json({
    success: true
  });
});

// ==============================
// SIGN IN
// ==============================
app.post("/api/auth/signin", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password required"
    });
  }

  if (!users[email]) {
    return res.status(401).json({
      message: "Invalid email"
    });
  }

  if (users[email] !== password) {
    return res.status(401).json({
      message: "Invalid password"
    });
  }

  res.json({
    success: true,
    message: "Verification completed successfully"
  });
});

// ==============================
// START SERVER
// ==============================
app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
