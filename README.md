# Secrets Web Application 🔐

🌐 **Live Demo:** =   https://secret-app-e61o.onrender.com

---

## 📌 Overview

The **Secrets** web application is a full-stack Node.js & Express application designed to illustrate robust user authentication, password security, session management, and protected routing. It allows users to securely create an account, log in, view protected user information, and anonymously share secrets.

---

## 🚀 Features & Assignment Verification

- **User Registration**:
  - Secure sign-up with Name, Email, and Password.
  - Client-side and server-side Email format validation (`regex`).
  - Strict Password verification (at least 1 uppercase letter, 1 lowercase letter, 1 number, 6–8 characters).
  - Password hashing using `bcrypt` (10 salt rounds) before database storage.
  - Interactive **Show/Hide Password** toggle feature on inputs.
  - Automatic redirect to `/login` upon successful registration.

- **Login Mechanisms**:
  - Secure login authentication with Email & Password.
  - Client-side and server-side validation for email and password formats.
  - Automatic redirect to protected `/secrets` page displaying logged-in user details.

- **Session Management & Security**:
  - Token-Based Authentication using **JSON Web Tokens (JWT)** with 24-hour expiration.
  - Secure, `HttpOnly` cookie-based session storage.
  - Custom `authenticateToken` middleware for route protection.
  - Unauthorized requests are automatically redirected to the login page.

- **Logout Mechanism**:
  - Clears `HttpOnly` token cookies upon logout.
  - Immediately redirects the user to the `/login` page.

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: EJS (Embedded JavaScript), Bootstrap 4, FontAwesome
- **Database**: MongoDB, Mongoose
- **Authentication & Security**: JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser`

---

## 📂 Project Structure

```text
secret/
├── public/
│   └── css/
│       └── style.css
├── views/
│   ├── partial/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   ├── home.ejs
│   ├── login.ejs
│   ├── register.ejs
│   ├── secrets.ejs
│   └── submit.ejs
├── app.js
├── package.json


⚙️ Local Setup & Run Guide
1. Clone the Repository
bash
git clone https://github.com/<YOUR_GITHUB_USERNAME>/secrets-app.git
cd secrets-app


2. Install Dependencies
npm install

3. Start the Local Server
bash
node app.js
├── package-lock.json
├── .gitignore
└── README.md
