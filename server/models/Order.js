import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
    {
        clientId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Client", // link to the client who placed the order
            required: false, // make true if you want only registered users
        },
        address: {
            name: String,
            street: String,
            city: String,
            state: String,
            zip: String,
            country: String,
        },
        items: [
            {
                id: String, // product id or SKU
                alt: String, // product name
                src: String, // product image
                qty: Number,
                price: Number,
            },
        ],
        subtotal: { type: Number, required: true },
        status: {
            type: String,
            default: "Pending", // Pending, Paid, Shipped, Delivered
        },
    },
    { timestamps: true }
);

const Order = mongoose.model("Order", OrderSchema);
export default Order;