import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const Signin = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // ✅ grab prefilled email from navigation state
    const prefilledEmail = location.state?.email || "";

    // ✅ initialize state with prefilled email
    const [email, setEmail] = useState(prefilledEmail);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const res = await axios.post("http://localhost:5000/api/account/check-email", { email });

            console.log("Server Response:", res.data);

            if (res.data.exists) {
                // ✅ user exists → go to signin (or password page)
                navigate("/login", { state: { email } });
            } else {
                // ❌ user does not exist → go to signup with prefilled email
                navigate("/checker", { state: { email } });
            }
        } catch (err) {
            console.error(err);
            setError("Server error, please try again");
        }
    };
    return (
        <div className="bg-white min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-200 to-gray-400">
            {/* Logo */}
            <div className="mb-6">
                <a href="#">
                    <img
                        src="../images/logo.png"
                        alt="Amazon"
                        className="h-28 w-100  position-relative "
                    />
                </a>
            </div>

            {/* Sign In Box */}
            <div className="w-80 border border-gray-300 rounded-md p-6 bg-gradient-to-b from-gray-200 to-gray-400">
                <h1 className="text-2xl font-semibold mb-4">Sign in</h1>

                {/* Email Input */}
                <label className="block text-sm font-semibold mb-1">Email or mobile phone number</label>
                <input
                    type="text"
                    className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                {/* Continue Button */}
                <button
                    onClick={(e) => {
                        console.log("Continue clicked ✅");
                        handleSubmit(e);
                    }}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md"
                >
                    Continue
                </button>

                {/* Notice */}
                <p className="text-xs text-gray-600 mt-4">
                    By continuing, you agree to Amazon's{" "}
                    <a href="#" className="text-blue-600 hover:underline">Conditions of Use</a>{" "}
                    and{" "}
                    <a href="#" className="text-blue-600 hover:underline">Privacy Notice</a>.
                </p>

                {/* Help Link */}
                <a href="#" className="text-xs text-blue-600 hover:underline mt-4 block">
                    Need help?
                </a>
            </div>

            {/* Divider */}
            <div className="flex items-center w-80 my-6">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="px-2 text-gray-500 text-xs">New to Amazon?</span>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Create Account Button */}
            <Link to="/signup">
                <button className="w-80 border border-gray-400 hover:bg-gray-100 text-black font-semibold py-2 rounded-md">
                    Create your Amazon account
                </button>
            </Link>
        </div>
    );
};

export default Signin;