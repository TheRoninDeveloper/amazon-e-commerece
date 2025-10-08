import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const EmailChecker = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // ✅ grab prefilled email from navigation state
    const prefilledEmail = location.state?.email || "";

    // ✅ initialize state with prefilled email
    const [email] = useState(prefilledEmail); // no need to update, so no setEmail

    // ✅ handle continue
    const handleContinue = () => {
        // later you can redirect to signup or do other logic
        navigate("/signup", { state: { email } });
        console.log("Continue clicked with email:", email);

    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-200 to-gray-400">
            {/* Logo */}
            <div className="mb-6">
                <a href="#">
                    <img
                        src="../images/logo.png"
                        alt="Amazon"
                        className="h-20"
                    />
                </a>
            </div>

            {/* Email Check Box */}
            <div className="w-96 border bg-gradient-to-b from-gray-200 to-gray-400 rounded-md p-6 bg-white shadow-sm">
                <h1 className="text-2xl font-semibold mb-4">Looks like you're new to Amazon</h1>

                {/* Email Input */}
                <label className="block text-sm font-semibold mb-1">Let's create an account using your email</label>
                <input
                    type="text"
                    value={email}
                    readOnly   // ✅ makes it non-editable
                    className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 bg-gray-100 text-gray-700 cursor-not-allowed"
                />

                {/* Continue Button */}
                <button
                    onClick={handleContinue}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md"
                >
                    Create an Account
                </button>
            </div>
        </div>
    );
};

export default EmailChecker;