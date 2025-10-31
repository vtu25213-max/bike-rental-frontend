import React from "react";
import { Link } from "react-router-dom";
import "./BikeDetails.css";

function MountainDetails() {
  return (
    <div className="bike-details-container">
      <h1 className="bike-title">🏔️ Mountain Bike Details</h1>

      <div className="bike-card">
        <img
          src="https://gaadiwaadi.com/wp-content/uploads/2023/11/All-New-Royal-Enfield-Himalayan-450-2.jpg"
          alt="Mountain Bike"
          className="bike-image"
        />
        <div className="bike-info">
          <h2>RockRider 500</h2>
          <p>
            Conquer any trail with the RockRider 500 — built for adventure, control,
            and endurance. Dual suspension ensures smooth rides across rugged paths.
          </p>
          <ul>
            <li>⚙️ Gear: 21-Speed Shimano</li>
            <li>🧭 Suspension: Dual Suspension</li>
            <li>🚲 Frame: Aluminum Alloy</li>
            <li>💰 Rent: ₹500/day</li>
          </ul>
          <Link to="/book-now">
            <button className="book-btn">Book This Bike</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MountainDetails;
