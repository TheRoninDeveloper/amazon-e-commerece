import React, { createContext, useState, useEffect } from "react";
import axios from "axios";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    // Load user from localStorage on mount
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) setUser(storedUser);
    }, []);

    // Login function
    const login = (userData) => {
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
    };
    const googleLogin = async (credentialResponse) => {
        try {
            const res = await axios.post("http://localhost:5000/api/account/google-login", {
                id_token: credentialResponse.credential, // send JWT to backend
            });

            if (res.data.success) {
                login(res.data.user); // Log in user in context
                console.log("Logged in with Google ✅", res.data.user);
            }
        } catch (err) {
            console.error("Google login failed:", err);
        }
    };


    return (
        <AuthContext.Provider value={{ user, login, logout, googleLogin }}>
            {children}
        </AuthContext.Provider>
    );
};