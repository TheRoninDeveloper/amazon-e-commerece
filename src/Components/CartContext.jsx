import React, { createContext, useContext, useState, useEffect } from "react";
import {AuthContext} from "../authorization/AuthContext.jsx";

const CartContext = createContext();

export function CartProvider({ children }) {
    const { user } = useContext(AuthContext); // we need user info
    const [cartItems, setCartItems] = useState([]);

    // Load cart per user
    useEffect(() => {
        if (user?._id) {
            const saved = localStorage.getItem(`cart_${user._id}`);
            setCartItems(saved ? JSON.parse(saved) : []);
        } else {
            setCartItems([]);
        }
    }, [user?._id]);

    // Save cart per user
    useEffect(() => {
        if (user?._id) {
            localStorage.setItem(`cart_${user._id}`, JSON.stringify(cartItems));
        }
    }, [cartItems, user?._id]);

    const addToCart = (item) => {
        setCartItems((prev) => {
            const exists = prev.find((p) => p.id === item.id);
            if (exists) {
                return prev.map((p) =>
                    p.id === item.id ? { ...p, qty: p.qty + 1 } : p
                );
            }
            return [...prev, { ...item, qty: 1 }];
        });
    };

    const updateQty = (id, qty) => {
        setCartItems((prev) =>
            prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, qty) } : p))
        );
    };

    const removeFromCart = (id) => {
        setCartItems((prev) => prev.filter((p) => p.id !== id));
    };

    const clearCart = () => {
        setCartItems([]);
        if (user?._id) localStorage.removeItem(`cart_${user._id}`);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, updateQty, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);