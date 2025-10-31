// src/pages/SuccessPage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./SuccessPage.css";

function SuccessPage() {
  const navigate = useNavigate();

  return (
    <div className="success-container">
      <div className="success-animation">
        <div className="checkmark">✔</div>
        <h2>Registration Successful!</h2>
        <p>Welcome to Bike Rental. Please login to continue.</p>
        <button onClick={() => navigate("/login")}>Go to Login</button>
      </div>
    </div>
  );
}

export default SuccessPage;
