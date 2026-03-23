import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const LoginSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Read token from URL query
    const params = new URLSearchParams(location.search);
    const token = params.get("token");

    if (token) {
      // Save token in localStorage for later API requests
      localStorage.setItem("token", token);
    }

    // Redirect to homepage after 2 seconds
    const timer = setTimeout(() => {
      navigate("/"); // redirect to your main page
    }, 2000);

    return () => clearTimeout(timer);
  }, [location, navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Login Successful!</h1>
      <p>Redirecting you to the homepage...</p>
    </div>
  );
};

export default LoginSuccess;