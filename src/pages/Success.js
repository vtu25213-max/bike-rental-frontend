import React from "react";
import { useLocation, Link } from "react-router-dom"; 
import "./Success.css"; 

function Success() {
  const location = useLocation();

  // --- Default Values (Used if no custom state is passed, e.g., after a Booking) ---
  const defaultMessage = "Your booking action has been completed successfully!";
  const defaultButtonText = "Go Home";
  const defaultButtonLink = "/";

  // Get the custom data from the state, or use default values
  const message = location.state?.message || defaultMessage;
  const buttonText = location.state?.buttonText || defaultButtonText;
  const buttonLink = location.state?.buttonLink || defaultButtonLink;

  // showBookButton is TRUE only if NO custom state was passed (i.e., it's a booking success)
  const showBookButton = !location.state;

  return (
    <div className="success-container">
      <div className="success-box">
        <div className="success-icon">✅</div>
        <h2>Success!</h2>
        {/* The message includes the username from registration */}
        <p>{message}</p>
        <div className="success-buttons">
          
          {/* Main Action Button (Go to Login/Dashboard/Home) */}
          <Link to={buttonLink} className="btn-primary">
            {buttonText}
          </Link>

          {/* Secondary Action Button (Only visible for the default Booking Success scenario) */}
          {showBookButton && (
            <Link to="/book-now" className="btn-secondary">
              Book Another Ride
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default Success;