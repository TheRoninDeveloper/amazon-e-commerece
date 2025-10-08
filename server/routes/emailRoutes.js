import express from "express";
import {sendWelcomeEmail} from "../emailService.js"

const router = express.Router();

router.get("/test-email", async (req, res) => {
  try {
    await sendWelcomeEmail("test@example.com", "Test User");
    res.status(200).json({ message: "Test email sent successfully!" });
  } catch (err) {
    console.error("Error sending email:", err);
    res.status(500).json({ error: "Failed to send email" });
  }
});
export default router;