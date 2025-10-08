import { GoogleLogin } from "@react-oauth/google";
import { useContext } from "react";
import { AuthContext } from "../authorization/AuthContext.jsx";

const GoogleButton = () => {
    const { googleLogin } = useContext(AuthContext);

    return (
        <GoogleLogin
            onSuccess={googleLogin}  // receives credentialResponse
            onError={() => console.error("Google login failed")}
        />
    );
};

export default GoogleButton;