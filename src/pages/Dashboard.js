import React from "react";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1>Welcome to Your Dashboard</h1>

      <div className="dashboard-cards">
        <div className="card">
          <h2>Available Bikes</h2>
          <p>24</p>
        </div>
        <div className="card">
          <h2>Total Bookings</h2>
          <p>58</p>
        </div>
        <div className="card">
          <h2>Active Users</h2>
          <p>12</p>
        </div>
        <div className="card">
          <h2>Total Revenue</h2>
          <p>₹42,500</p>
        </div>
      </div>

      <div className="recent-section">
        <h2>Recent Bookings</h2>
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Bike</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Chandu</td>
              <td>Royal Enfield Himalayan</td>
              <td>29 Oct 2025</td>
              <td>Confirmed</td>
            </tr>
            <tr>
              <td>Ravi</td>
              <td>Duke 390</td>
              <td>30 Oct 2025</td>
              <td>Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
