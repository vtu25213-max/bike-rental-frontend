import React from "react";
import { Link } from "react-router-dom";
import "./BikeDetails.css";

function ElectricDetails() {
  return (
    <div className="bike-details-container">
      <h1 className="bike-title">⚡ Electric Bike Details</h1>

      <div className="bike-card">
        <img
          src="https://i0.wp.com/thereviewstories.com/wp-content/uploads/2023/02/Ultraviolette-F77.jpg?ssl=1"
          alt="Electric Bike"
          className="bike-image"
        />
        <div className="bike-info">
          <h2>VoltRunner E-Bike</h2>
          <p>
            Experience eco-friendly riding with VoltRunner — built for speed,
            comfort, and long-range performance. Perfect for modern commuters.
          </p>
          <ul>
            <li>🔋 Battery: 48V Lithium-ion</li>
            <li>⚡ Range: 80 km per charge</li>
            <li>🚴 Motor: 250W Hub Motor</li>
            <li>💰 Rent: ₹700/day</li>
          </ul>
          <Link to="/book-now">
            <button className="book-btn">Book This Bike</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ElectricDetails;
