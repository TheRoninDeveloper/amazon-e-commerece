import { sendWelcomeEmail } from "../emailService.js";
import express from "express";
const router = express.Router();
router.post("/register", async (req, res) => {
    const { name, email, password } = req.body;

    // Save user in DB (example)
    const newUser = await User.create({ name, email, password });

    // Send email after saving user
    await sendWelcomeEmail(email, name);

    res.status(201).json({ message: "Account created & email sent!" });
});