import nodemailer from "nodemailer";
import { google } from "googleapis";

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;
const REFRESH_TOKEN = process.env.GOOGLE_REFRESH_TOKEN;
;

const oAuth2Client = new google.auth.OAuth2(
    CLIENT_ID,
    CLIENT_SECRET,
    REDIRECT_URI
);
oAuth2Client.setCredentials({ refresh_token: REFRESH_TOKEN });

export async function sendWelcomeEmail(email, name) {
    try {
        const accessToken = await oAuth2Client.getAccessToken();

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                type: "OAuth2",
                user: "your-email@gmail.com",
                clientId: CLIENT_ID,
                clientSecret: CLIENT_SECRET,
                refreshToken: REFRESH_TOKEN,
                accessToken: accessToken.token,
            },
        });


        // Email content with HTML
        const mailOptions = {
            from: `"My Shop" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Welcome to My Shop 🎉",
            html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f8f9fa; border-radius: 10px;">
          <h2 style="color: #4CAF50;">Welcome, ${name}!</h2>
          <p>Thank you for signing up at <strong>My Shop</strong>. We're excited to have you on board! 🎉</p>
          <p>Here’s what you can do next:</p>
          <ul>
            <li>Browse our latest products</li>
            <li>Add items to your cart</li>
            <li>Enjoy exclusive discounts</li>
          </ul>
          <p style="margin-top: 20px;">Happy Shopping! 🛒</p>
          <p style="color: #888;">– The My Shop Team</p>
        </div>
      `,
        };

        // Send email
        const result = await transporter.sendMail(mailOptions);
        console.log("Email sent successfully:", result.messageId);
    } catch (error) {
        console.error("Error sending email:", error);
    }
}