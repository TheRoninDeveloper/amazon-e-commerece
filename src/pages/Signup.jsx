import React from "react";
import {Link} from "react-router-dom";

const Signup = () => {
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
            <div className="w-80 border border-gray-300 rounded-md p-6">
                <h1 className="text-2xl font-semibold mb-4">Sign up</h1>

                {/* Email Input */}
                <label className="block text-sm font-semibold mb-1">Email or mobile phone number</label>
                <input
                    type="text"
                    className="w-full border border-gray-400 rounded-md px-3 py-2 mb-4 focus:ring-2 focus:ring-yellow-400 focus:outline-none"
                />

                {/* Continue Button */}
                <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 rounded-md">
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
            <Link to="/signin "> <button className="w-80 border border-gray-400 hover:bg-gray-100 text-black font-semibold py-2 rounded-md">
                Already have an account?
            </button></Link>
        </div>
    );
};

export default Signup;