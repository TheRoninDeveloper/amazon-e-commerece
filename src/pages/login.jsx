import React, { useState,useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import {AuthContext} from "../authorization/AuthContext.jsx";
import GoogleButton from "../Components/GoogleButton.jsx";

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useContext(AuthContext);

    // ✅ Prefill email if coming from checker/signup
    const prefilledEmail = location.state?.email || "";
    const [email, setEmail] = useState(prefilledEmail);
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/account/login", {
                email,
                password,
            });
            console.log("Login Response:", res.data);

            if (res.data.success) {
                login(res.data.user); // ✅ use AuthContext login
                navigate("/");        // redirect to home
            } else {
                setError(res.data.message || "Invalid credentials");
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
                        className="h-28 w-100"
                    />
                </a>
            </div>

            {/* Sign In Box */}
            <div className="w-80 border border-gray-300 rounded-md p-6 bg-gradient-to-b from-gray-200 to-gray-400">
                <h1 className="text-2xl font-semibold mb-4">Sign in</h1>

                <form onSubmit={handleLogin}>
                    {/* Email Input */}
                    <label className="block text-sm font-semibold mb-1">
                        Email or mobile phone number
                    </label>
                    <input
                        type="text"
                        className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    {/* Password Input */}
                    <label className="block text-sm font-semibold mb-1">Password</label>
                    <input
                        type="password"
                        className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {/* Error */}
                    {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

                    {/* Continue Button */}
                    <button
                        type="submit"
                        className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md"
                    >
                        Continue
                    </button>
                </form>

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

            {/* Google Login Button */}
            <div className="mt-4 w-80">
               <GoogleButton/>
            </div>

        </div>
    );
};

export default Login;
