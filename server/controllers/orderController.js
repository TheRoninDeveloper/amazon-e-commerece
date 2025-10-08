import Order from "../models/Order.js";

// ✅ Create new order
export const createOrder = async (req, res) => {
    try {
        console.log("📦 Incoming Order:", req.body);  // Debug log

        const { clientId, address, items, subtotal } = req.body;

        // ⚠️ Basic validation
        if (!clientId || !address || !items || items.length === 0) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const newOrder = new Order({
            clientId,
            address,
            items,
            subtotal,
        });

        await newOrder.save();

        res.status(201).json({
            message: "Order placed successfully ✅",
            order: newOrder
        });
    } catch (error) {
        console.error("❌ Order error:", error);
        res.status(500).json({ message: "Failed to place order" });
    }
};

// ✅ Get all orders (Admin use)
export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("clientId", "name email") // show user info if needed
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        console.error("❌ Get all orders error:", error);
        res.status(500).json({ message: "Failed to fetch orders" });
    }
};

// ✅ Get a single user's orders
export const getUserOrders = async (req, res) => {
    try {
        const { clientId } = req.params;

        if (!clientId) {
            return res.status(400).json({ message: "Client ID is required" });
        }

        const orders = await Order.find({ clientId })
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        console.error("❌ Get user orders error:", error);
        res.status(500).json({ message: "Failed to fetch user orders" });
    }
};