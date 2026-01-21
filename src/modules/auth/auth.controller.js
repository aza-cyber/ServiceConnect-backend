const pool = require('../../config/db');
const { hashPassword } = require('../../utils/password');
const { comparePassword } = require("../../utils/password");
const { generateToken } = require("../../utils/jwt");

exports.register = async (req, res) => {
  try {
    const { name, phone, email, password, role } = req.body;

    if (!name || !phone || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const hashedPassword = await hashPassword(password);

    await pool.query(
      `INSERT INTO users (name, phone, email, password, role)
       VALUES (?, ?, ?, ?, ?)`,
      [name, phone, email, hashedPassword, role || "CLIENT"]
    );

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
  console.error("REGISTER ERROR:", error);
  res.status(500).json({
    message: "Server error",
    error: error.message
  });
}

};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const [rows] = await pool.query(
      "SELECT id, name, email, role, password, status FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = rows[0];

    if (user.status === "BLOCKED") {
      return res.status(403).json({ message: "Account is blocked" });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken({
      id: user.id,
      role: user.role,
    });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};
