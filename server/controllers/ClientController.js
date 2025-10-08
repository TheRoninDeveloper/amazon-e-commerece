import Client from "../models/Client.js";
import { OAuth2Client } from "google-auth-library";
import {sendWelcomeEmail} from "../emailService.js";

const oauthClient = new OAuth2Client(process.env.VITE_GOOGLE_CLIENT_ID);

export const registerClient = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Check if user already exists
        const ClientExists = await Client.findOne({ email });
        if (ClientExists) {
            return res.status(400).json({ message: "Client already exists" });
        }

        // Create new client
        const client = await Client.create({ name, email, password });

        if (client) {
            // Send welcome email after successful account creation
            await sendWelcomeEmail(email, name);

            res.status(201).json({
                _id: client._id,
                name: client.name,
                email: client.email,
                address: client.address || null,
                message: "Account created & email sent successfully"
            });
        } else {
            res.status(400).json({ message: "Invalid Client data" });
        }
    } catch (error) {
        console.error("Register Client Error:", error);
        res.status(500).json({ message: "Server error" });
    }
};
export const userChecker = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }

        const clientExists = await Client.findOne({ email });

        if (clientExists) {
            // email already in DB
            return res.json({ success: true, exists: true, message: "Client already exists" });
        } else {
            // email not found
            return res.json({ success: true, exists: false, message: "Client not found" });
        }
    } catch (err) {
        console.error("Email check error:", err.message);
        res.status(500).json({ success: false, message: "Server error" });
    }
};



// Example login controller
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find client in DB
        const client = await Client.findOne({ email });
        if (!client) return res.status(404).json({ success: false, message: "Client not found" });

        // Check password (plain text for now, ideally use hashing)
        if (client.password !== password) {
            return res.status(400).json({ success: false, message: "Invalid credentials" });
        }

        // ✅ Return client info including address
        res.json({
            success: true,
            user: {
                _id: client._id,
                name: client.name,
                email: client.email,
                address: client.address || null,
            },
        });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};
export const updateAddress = async (req, res) => {
    const { userId } = req.params;
    const { address } = req.body;

    try {
        const client = await Client.findByIdAndUpdate(
            userId,
            { address },
            { new: true }
        );

        if (!client) return res.status(404).json({ message: "User not found" });

        res.json({ success: true, address: client.address });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};
export const getClientById = async (req, res) => {
    try {
        const { id } = req.params;
        console.log("Fetching client with ID:", id); // ✅ debug log
        const client = await Client.findById(id);
        console.log("Client found:", client);

        if (!client) {
            return res.status(404).json({ message: "Client not found" });
        }

        res.json({
            _id: client._id,
            name: client.name,
            email: client.email,
            address: client.address || null, // include saved address
        });
    } catch (err) {
        console.error("Get client error:", err.message);
        res.status(500).json({ message: "Server error" });
    }
};
export const googleLogin = async (req, res) => {
    try {
        const { id_token } = req.body; // frontend sends only id_token

        const ticket = await oauthClient.verifyIdToken({
            idToken: id_token,
            audience: process.env.VITE_GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        const { email, name, sub: googleId } = payload;

        if (!email || !name || !googleId) {
            return res.status(400).json({ success: false, message: "Invalid Google token" });
        }

        let clientUser = await Client.findOne({ email });

        if (!clientUser) {
            clientUser = await Client.create({
                name,
                email,
                password: googleId, // placeholder
                address: null,
            });
        }

        res.json({
            success: true,
            user: {
                _id: clientUser._id,
                name: clientUser.name,
                email: clientUser.email,
                address: clientUser.address || null,
            },
        });
    } catch (err) {
        console.error("Google login error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};