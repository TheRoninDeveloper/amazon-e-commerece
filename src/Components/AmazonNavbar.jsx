import React, { useState, useEffect, useContext } from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "./CartContext";
import "../style.css";
import { Link } from "react-router-dom";
import { AuthContext } from "../authorization/AuthContext.jsx";
import {useNavigate} from "react-router-dom";
const AmazonNavbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useCart();
    const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [selectedLang, setSelectedLang] = useState({
        flag: "🇺🇸",
        code: "EN",
        label: "English",
    });

    const languages = [
        { flag: "🇺🇸", code: "EN", label: "English" },
        { flag: "🇫🇷", code: "FR", label: "Français" },
        { flag: "🇩🇪", code: "DE", label: "Deutsch" },
        { flag: "🇯🇵", code: "JP", label: "日本語" },
    ];

    const handleSelect = (lang) => {
        setSelectedLang(lang);
        setOpen(false); // close dropdown after selecting
    };

    return (
        <nav className="bg-[#131921] text-white px-3 py-1 flex items-center ">
            {/* Left - Logo */}
            <div className="flex items-center space-x-4">
                <a href="#">
                    <img
                        src="../images/logo.png"
                        alt="Amazon"
                        className="h-20 w-100 position-relative"
                    />
                </a>
            </div>

            {/* Middle - Search */}
            <div className="search flex-grow mx-9 hidden md:flex">
                <input
                    type="text"
                    placeholder="Search Amazon"
                    className="search flex-grow px-3 py-2 rounded-l-md text-black focus:outline-none bg-white"
                />
                <button className="bg-yellow-400 px-4 py-2 rounded-r-md hover:bg-yellow-500">
                    🔍
                </button>
            </div>

            {/* Right - Options */}
            <div className="flex items-center space-x-6 text-sm font-medium">
                {/* Language Selector */}
                <div
                    className="flex items-center space-x-1 cursor-pointer border border-transparent hover:border-white px-2 py-1 rounded relative"
                    onClick={() => setOpen(!open)}
                >
                    <span className="text-lg">{selectedLang.flag}</span>
                    <span className="text-sm font-bold">{selectedLang.code}</span>
                    <svg
                        className="w-4 h-4 ml-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>

                    {/* Dropdown */}
                    {open && (
                        <div className="absolute top-10 left-0 bg-white text-black rounded shadow-lg w-32 z-50">
                            <ul className="text-sm">
                                {languages.map((lang) => (
                                    <li
                                        key={lang.code}
                                        onClick={() => handleSelect(lang)}
                                        className="px-3 py-2 hover:bg-gray-200 cursor-pointer flex items-center space-x-2"
                                    >
                                        <span>{lang.flag}</span>
                                        <span>{lang.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* Account */}
                <div className="cursor-pointer">
                    <div className="flex items-center space-x-2">
                        {user ? (
                            <>
                                <span className="text-gray-300">Hello, {user.name}</span>
                                <span className="font-bold">Account & Lists</span>
                                <button
                                    onClick={logout}
                                    className="bg-red-500 px-3 py-1 rounded ml-2"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link to="/signin" className="flex items-center space-x-2">
                                <span className="text-gray-300">Hello, Sign in</span>
                                <span className="font-bold">Account & Lists</span>
                            </Link>
                        )}
                    </div>
                </div>


                {/* Orders */}
                <div className="cursor-pointer">

                    <p className="text-gray-300 font-bold">Returns & Orders</p>


                </div>

                {/* Cart */}
                <div className="relative cursor-pointer flex items-center" onClick={() => navigate("/cart")}>
                    <ShoppingCart className="h-6 w-6" />
                    <span className="absolute -top-2 -right-2 bg-yellow-400 text-black rounded-full text-xs px-1">
          {cartCount}
        </span>
                    <p className="ml-2 font-bold hidden md:block">Cart</p>
                </div>
            </div>
        </nav>
    );
};

export default AmazonNavbar;