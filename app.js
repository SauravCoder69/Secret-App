const express = require("express");
const bodyParser = require("body-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
var app = express();

const JWT_SECRET = "your-secret-key-change-this-in-production";

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cookieParser());
const mongoose = require("mongoose");
// mongoose.connect("mongodb://localhost:27017/secrets");
mongoose.connect(
  "mongodb+srv://sauravjha4575:SauravJha%4012@cluster0.kzarmlp.mongodb.net/secrets?retryWrites=true&w=majority&appName=Cluster0"
);

const trySchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const item = mongoose.model("second", trySchema);

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const token = req.cookies.token;
  
  if (!token) {
    return res.redirect("/login");
  }
  
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.clearCookie("token");
    return res.redirect("/login");
  }
};

app.get("/", function (req, res) {
  res.render("home");
});

app.post("/register", async function (req, res) {
  const name = req.body.name;
  const email = req.body.username;
  const password = req.body.password;

  // Validate name
  if (!name || name.trim().length === 0) {
    return res.send("❌ Name is required!");
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.send(
      "❌ Invalid email format! Please enter a valid email address."
    );
  }

  // Validate password: 6-8 characters, one lowercase, one uppercase, one number
  console.log("Password received:", password);
  console.log("Password length:", password.length);
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,8}$/;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const correctLength = password.length >= 6 && password.length <= 8;
  
  console.log("Has lowercase:", hasLower);
  console.log("Has uppercase:", hasUpper);
  console.log("Has number:", hasNumber);
  console.log("Correct length (6-8):", correctLength);
  console.log("Regex test result:", passwordRegex.test(password));
  
  if (!passwordRegex.test(password)) {
    let errorMsg = "❌ Password validation failed: ";
    if (!correctLength) errorMsg += "Must be 6-8 characters. ";
    if (!hasLower) errorMsg += "Missing lowercase letter. ";
    if (!hasUpper) errorMsg += "Missing uppercase letter. ";
    if (!hasNumber) errorMsg += "Missing number. ";
    return res.send(errorMsg);
  }

  try {
    // Check if user already exists
    const existingUser = await item.findOne({ email: email });
    if (existingUser) {
      return res.send("❌ User with this email already exists!");
    }

    const saltRounds = 10;
    const salt = await bcrypt.genSalt(saltRounds);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new item({
      name: name,
      email: email,
      password: hashedPassword,
    });
    await newUser.save();
    res.redirect("/login");
  } catch (err) {
    console.error("Registration error:", err);
    res.send("❌ Registration failed. Please try again.");
  }
});

app.post("/login", async function (req, res) {
  const username = req.body.username;
  const password = req.body.password;

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(username)) {
    return res.send("❌ Invalid email format!");
  }

  // Validate password format
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,8}$/;
  if (!passwordRegex.test(password)) {
    return res.send("❌ Invalid password format!");
  }

  try {
    const foundUser = await item.findOne({ email: username });

    if (foundUser) {
      const isMatch = await bcrypt.compare(password, foundUser.password);

      if (isMatch) {
        // Create JWT token
        const token = jwt.sign(
          { 
            id: foundUser._id, 
            email: foundUser.email,
            name: foundUser.name 
          },
          JWT_SECRET,
          { expiresIn: "24h" }
        );

        // Set secure, HttpOnly cookie
        res.cookie("token", token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: 24 * 60 * 60 * 1000, // 24 hours
        });

        res.redirect("/secrets");
      } else {
        res.send("❌ Incorrect password!");
      }
    } else {
      res.send("❌ User not found!");
    }
  } catch (err) {
    console.error("Login error:", err);
    res.send("❌ Login error!");
  }
});

app.get("/login", function (req, res) {
  res.render("login");
});

app.get("/register", function (req, res) {
  res.render("register");
});

app.get("/secrets", authenticateToken, function (req, res) {
  res.render("secrets", { user: req.user });
});

app.get("/logout", function (req, res) {
  res.clearCookie("token");
  res.redirect("/login");
});
PORT = 8000
app.listen(PORT, function () {
  console.log(`📍 Server running at: http://localhost:${PORT}`);
});
