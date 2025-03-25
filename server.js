require("dotenv").config();
const express = require("express");
const axios = require("axios");
const nodemailer = require("nodemailer");
require("dotenv").config();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const auth0Domain = process.env.AUTH0_DOMAIN;
// const auth0Audience = process.env.AUTH0_AUDIENCE;

// Email Transporter
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Token verification & email sending
app.post("/auth/callback", async (req, res) => {
  const { token } = req.body;

  try {
    // Validate the Auth0 token
    const response = await axios.get(`https://${auth0Domain}/userinfo`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const userEmail = response.data.email;
    if (!userEmail) return res.status(400).json({ error: "Email not found" });

    // Send an email with the token
    await transporter.sendMail({
      from: `"Auth0 App" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: "Your Auth Token",
      text: `Here is your authentication token: ${token}`,
    });

    res.json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Auth0 verification failed", error);
    res.status(401).json({ error: "Unauthorized" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
