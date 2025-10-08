import { google } from "googleapis";
import dotenv from "dotenv";
dotenv.config();

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;

const oAuth2Client = new google.auth.OAuth2(
    CLIENT_ID,
    CLIENT_SECRET,
    REDIRECT_URI
);

// Step 1: Generate URL
const SCOPES = ["https://mail.google.com/"];
const authUrl = oAuth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
});

console.log("Authorize this app by visiting this URL:", authUrl);

// Step 2: After visiting the URL, copy the code you get in the browser
// Then run: node getRefreshToken.js <PASTE_YOUR_CODE_HERE>
if (process.argv[2]) {
    const code = process.argv[2];
    oAuth2Client.getToken(code, (err, token) => {
        if (err) return console.error("Error retrieving access token", err);
        console.log("Your Refresh Token:", token.refresh_token);
        console.log(
            "Add this line to your .env:\nGOOGLE_REFRESH_TOKEN=" + token.refresh_token
        );
    });
}