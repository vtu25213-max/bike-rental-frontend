import React from "react";
import { Link } from "react-router-dom";
import "./BikeDetails.css";

function RacingDetails() {
  return (
    <div className="bike-details-container">
      <h1 className="bike-title">🏁 Racing Bike Details</h1>

      <div className="bike-card">
        <img
  
          src="https://www.team-bhp.com/sites/default/files/styles/check_extra_large_for_review/public/IMG_4311_1.jpg"
          alt="Racing Bike"
          className="bike-image"
        />
        <div className="bike-info">
          <h2>SpeedX Fury 700C</h2>
          <p>
            The SpeedX Fury is crafted for speed enthusiasts — lightweight, aerodynamic,
            and designed to give you maximum velocity on open roads.
          </p>
          <ul>
            <li>⚙️ Gear: 22-Speed Shimano</li>
            <li>🧱 Frame: Carbon Fiber</li>
            <li>🏎️ Max Speed: 60 km/h</li>
            <li>💰 Rent: ₹650/day</li>
          </ul>
          <Link to="/book-now">
            <button className="book-btn">Book This Bike</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RacingDetails;
