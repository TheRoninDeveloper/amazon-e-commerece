import React, { useState, useContext, useEffect } from "react";
import { useCart } from "../Components/CartContext.jsx";
import { AuthContext } from "../authorization/AuthContext.jsx";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function CheckoutPage() {
    const { cartItems, clearCart } = useCart();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    // Controlled inputs
    const [formData, setFormData] = useState({
        name: "",
        street: "",
        city: "",
        state: "",
        zip: "",
        country: "",
    });
    const [address, setAddress] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);

    // Automatically load user's last saved address on mount or user change
    useEffect(() => {
        console.log("Current user in CheckoutPage:", user);
        const loadAddress = async () => {
            if (user?._id) {
                try {
                    const res = await axios.get(`http://localhost:5000/api/account/${user._id}`);
                    if (res.data.address) {
                        setAddress(res.data.address);
                        setFormData(res.data.address);
                    } else {
                        setAddress(null);
                        setFormData({
                            name: "",
                            street: "",
                            city: "",
                            state: "",
                            zip: "",
                            country: "",
                        });
                    }
                } catch (err) {
                    console.error("Failed to fetch address:", err);
                }
            } else {
                setAddress(null);
                setFormData({
                    name: "",
                    street: "",
                    city: "",
                    state: "",
                    zip: "",
                    country: "",
                });
            }
        };

        loadAddress();
    }, [user]);
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const itemCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSave = async () => {
        setAddress({ ...formData });
        setShowForm(false);

        if (user?._id) {
            // Save to localStorage (optional, still useful for refresh)
            localStorage.setItem(`address_${user._id}`, JSON.stringify(formData));

            try {
                await axios.put(`http://localhost:5000/api/account/address/${user._id}`, {
                    address: formData,
                });
                console.log("Address saved to backend ✅");
            } catch (err) {
                console.error("Failed to save address:", err);
            }
        }
    };

    const handleCheckout = async () => {
        if (!user?._id) {
            alert("⚠️ Please login before placing an order.");
            return;
        }
        if (!address) {
            alert("⚠️ Please add a delivery address.");
            return;
        }
        if (cartItems.length === 0) {
            alert("⚠️ Your cart is empty.");
            return;
        }

        try {
            setLoading(true);

            const orderData = {
                clientId: user._id,
                address: { ...address },
                items: cartItems.map((item) => ({
                    id: item.id,
                    alt: item.alt,
                    src: item.src,
                    qty: item.qty,
                    price: item.price,
                })),
                subtotal,
            };

            const res = await axios.post("http://localhost:5000/api/orders", orderData);

            alert("Order placed successfully! ✅");
            console.log("Order response:", res.data);

            // ✅ Clear cart after order
            clearCart();
            navigate("/");
        } catch (error) {
            console.error("Checkout error:", error.response?.data || error.message);
            alert("Something went wrong while placing the order ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex gap-6 p-6 bg-gray-100 min-h-screen">
            {/* Left side */}
            <div className="flex-1 bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-2xl font-bold mb-6 border-b pb-2">Checkout</h2>

                {/* Delivery Address */}
                <h3 className="text-xl font-semibold mb-4">1. Delivery Address</h3>

                {!showForm ? (
                    <div className="border p-4 rounded-lg shadow-sm mb-6">
                        {address ? (
                            <>
                                <p className="font-semibold">{address.name}</p>
                                <p>{address.street}</p>
                                <p>
                                    {address.city}, {address.state} {address.zip}
                                </p>
                                <p>{address.country}</p>
                            </>
                        ) : (
                            <p>No address added yet</p>
                        )}

                        <div className="mt-3 flex gap-3">
                            <button
                                onClick={() => setShowForm(true)}
                                className="px-4 py-2 border rounded bg-gray-100 hover:bg-gray-200"
                            >
                                {address ? "Edit" : "Add Address"}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="border p-4 rounded-lg shadow-sm mb-6">
                        <h4 className="text-lg font-semibold mb-3">Enter Address</h4>
                        <div className="grid gap-3">
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            />
                            <input
                                type="text"
                                name="street"
                                placeholder="Street Address"
                                value={formData.street}
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            />
                            <input
                                type="text"
                                name="city"
                                placeholder="City"
                                value={formData.city}
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            />
                            <div className="flex gap-3">
                                <input
                                    type="text"
                                    name="state"
                                    placeholder="State"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className="border p-2 rounded flex-1"
                                />
                                <input
                                    type="text"
                                    name="zip"
                                    placeholder="Zip Code"
                                    value={formData.zip}
                                    onChange={handleChange}
                                    className="border p-2 rounded flex-1"
                                />
                            </div>
                            <input
                                type="text"
                                name="country"
                                placeholder="Country"
                                value={formData.country}
                                onChange={handleChange}
                                className="border p-2 rounded w-full"
                            />
                        </div>

                        <div className="mt-4 flex gap-3">
                            <button
                                onClick={handleSave}
                                className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded"
                            >
                                Save Address
                            </button>
                            <button
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 border rounded bg-gray-100 hover:bg-gray-200"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}

                {/* Products */}
                <h3 className="text-xl font-semibold mb-4">2. Review Items</h3>
                <div className="flex flex-col gap-4">
                    {cartItems.length === 0 ? (
                        <p>Your cart is empty</p>
                    ) : (
                        cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-4 border p-4 rounded-lg shadow-sm bg-white"
                            >
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    className="w-20 h-20 object-contain"
                                />
                                <div className="flex-1">
                                    <h3 className="font-semibold">{item.alt}</h3>
                                    <p className="text-gray-600">
                                        ${item.price} x {item.qty}
                                    </p>
                                    <p className="font-bold">
                                        ${(item.price * item.qty).toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Right side */}
            <div className="w-1/3 h-fit bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                <p className="mb-2">
                    Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"}):{" "}
                    <span className="font-bold text-green-600">${subtotal.toFixed(2)}</span>
                </p>
                <button
                    onClick={handleCheckout}
                    disabled={loading}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-medium text-lg transition disabled:opacity-50"
                >
                    {loading ? "Processing..." : "Proceed to Pay"}
                </button>
            </div>
        </div>
    );
}