import React, {useContext, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import axios from "axios";
import GoogleButton from "../Components/GoogleButton.jsx";

const Signup = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const prefilledEmail = location.state?.email || ""; // ✅ Get email from Signin

    const [formData, setFormData] = useState({
        name: "",
        email: prefilledEmail, // ✅ Prefill email if passed
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            // Call backend API
            const res = await axios.post("http://localhost:5000/api/account/register", {
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });

            alert("Account created successfully!");
            console.log(res.data);
            navigate("/");


            // ❌ No navigation here, just signup complete
        } catch (error) {
            console.error(error.response?.data || error.message);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className=" min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-200 to-gray-400">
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

            {/* Sign Up Box */}
            <form
                className="w-96 border bg-gradient-to-b from-gray-200 to-gray-400 rounded-md p-6 bg-white shadow-sm"
                onSubmit={handleSubmit}
            >
                <h1 className="text-2xl font-semibold mb-4">Create account</h1>

                {/* Name */}
                <label className="block text-sm font-semibold mb-1">Your name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="First and last name"
                    className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />

                {/* Email / Phone */}
                <label className="block text-sm font-semibold mb-1">Email or mobile phone number</label>
                <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />

                {/* Password */}
                <label className="block text-sm font-semibold mb-1">Password</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    className="w-full border border-gray-400 rounded-md px-3 py-2 mb-2 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />
                <p className="text-xs text-gray-600 mb-4">Passwords must be at least 6 characters.</p>

                {/* Confirm Password */}
                <label className="block text-sm font-semibold mb-1">Re-enter password</label>
                <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full border border-gray-400 rounded-md px-3 py-2 mb-6 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />

                {/* Continue Button */}
                <button
                    type="submit"
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md"
                >
                    Continue
                </button>

                {/* Notice */}
                <p className="text-xs text-gray-600 mt-4">
                    By creating an account, you agree to Amazon's{" "}
                    <a href="#" className="text-blue-600 hover:underline">Conditions of Use</a>{" "}
                    and{" "}
                    <a href="#" className="text-blue-600 hover:underline">Privacy Notice</a>.
                </p>
            </form>

            {/* Divider */}
            <div className="flex items-center w-96 my-6">
                <div className="flex-grow border-t border-gray-300"></div>
                <div className="px-2 text-gray-500 text-xs">Already have an account?</div>
                <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Sign In Redirect */}
            <a
                href="/signin"
                className="w-96 border border-gray-400 hover:bg-gray-100 text-black font-semibold py-2 rounded-md text-center"
            >
                Sign in
            </a>
            <div className="mt-4 w-80">
                    <GoogleButton/>
                </div>

        </div>

    );
};

export default Signup;