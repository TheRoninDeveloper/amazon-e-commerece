import React, { useContext } from "react";
import { Trash2 } from "lucide-react";
import { useCart } from "../Components/CartContext.jsx";
import AmazonNavbar from "../Components/AmazonNavbar.jsx";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../authorization/AuthContext.jsx";

export default function CartPage() {
    const { cartItems, updateQty, removeFromCart } = useCart();
    const { user } = useContext(AuthContext); // ✅ get logged-in user
    const navigate = useNavigate();

    const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    const handleCheckout = () => {
        if (!user) {
            // If no logged-in user, redirect to login page
            alert("Please login to proceed to checkout.");
            navigate("/login");
        } else {
            // If logged in, go to checkout page
            navigate("/checkout");
        }
    };

    return (
        <div>
            <AmazonNavbar />
            <div className="flex gap-6 p-6 bg-gray-100 min-h-screen">
                {/* Left side - Cart items */}
                <div className="flex-1 bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-2xl font-bold mb-6 border-b pb-2">Shopping Cart</h2>

                    {cartItems.length === 0 ? (
                        <p className="text-gray-600">Your cart is empty.</p>
                    ) : (
                        cartItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-6 py-4 border-b"
                            >
                                {/* Product Image */}
                                <img
                                    src={item.src}
                                    alt={item.alt}
                                    className="w-28 h-28 object-contain"
                                />

                                {/* Product Details */}
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg">{item.alt}</h3>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Eligible for FREE Shipping
                                    </p>
                                    <div className="flex items-center gap-2 mt-3">
                                        <button
                                            onClick={() => updateQty(item.id, item.qty - 1)}
                                            className="px-2 py-1 border rounded hover:bg-gray-100"
                                        >
                                            -
                                        </button>
                                        <span className="px-3">{item.qty}</span>
                                        <button
                                            onClick={() => updateQty(item.id, item.qty + 1)}
                                            className="px-2 py-1 border rounded hover:bg-gray-100"
                                        >
                                            +
                                        </button>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="ml-4 text-sm text-red-500 hover:text-red-700 flex items-center gap-1"
                                        >
                                            <Trash2 size={16} /> Delete
                                        </button>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="font-bold text-lg text-gray-800">
                                    ${(item.price * item.qty).toFixed(2)}
                                </div>
                            </div>
                        ))
                    )}

                    {/* Subtotal at bottom */}
                    {cartItems.length > 0 && (
                        <div className="text-right font-semibold text-lg mt-6">
                            Subtotal ({cartItems.length} items):{" "}
                            <span className="text-green-600">${total.toFixed(2)}</span>
                        </div>
                    )}
                </div>

                {/* Right side - Order summary */}
                <div className="w-1/3 h-fit bg-white p-6 rounded-lg shadow-md">
                    <p className="mb-4 text-lg">
                        Subtotal ({cartItems.length} items):{" "}
                        <span className="font-bold text-green-600">
                            ${total.toFixed(2)}
                        </span>
                    </p>
                    <button
                        onClick={handleCheckout}
                        className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-medium text-lg transition"
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}