import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookingSuccess.css";

function BookingSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state?.bookingData;

  return (
    <div className="booking-success-container">
      <div className="booking-success-card">
        <h2>✅ Booking Successful!</h2>

        {bookingData ? (
          <div className="details">
            <p><strong>Proof:</strong> {bookingData.proofId}</p>
            <p><strong>Proof Number:</strong> {bookingData.aadhaar}</p>
            <p><strong>Email:</strong> {bookingData.email}</p>
            <p><strong>Phone:</strong> {bookingData.phone}</p>
            <p><strong>Days:</strong> {bookingData.days}</p>
            <p><strong>Start Date:</strong> {bookingData.startDate}</p>
            <p><strong>Delivery Date:</strong> {bookingData.deliveryDate}</p>
          </div>
        ) : (
          <div className="no-data">
            <p>No booking data found.</p>
          </div>
        )}

        <div className="buttons">
          <button onClick={() => navigate("/")}>🏠 Home</button>
          <button onClick={() => navigate("/bikes")}>🚴 Book Again</button>
        </div>
      </div>
    </div>
  );
}

export default BookingSuccess;
