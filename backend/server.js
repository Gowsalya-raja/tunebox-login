const express = require("express");

const app = express();

const PORT = 5000;

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("TuneBox Backend is working!");
});

// Mock credentials
const users = [
  {
    email: "demo@tunebox.com",
    password: "Welcome123"
  }
];

// Login API
app.post("/api/login", (req, res) => {

  console.log("Login API called!");

  const { email, password } = req.body;

  const user = users.find(
    (u) =>
      u.email === email &&
      u.password === password
  );

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Login successful!",
    user: {
      email: user.email
    }
  });

});

// Start backend
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
