import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookNow.css";

function BookNow() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    proofId: "",
    aadhaar: "",
    photo: null,
    phone: "",
    email: "",
    days: "",
    startDate: "",
    deliveryDate: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Data:", formData);

    // Navigate to booking success page with details
    navigate("/booking-success", { state: { bookingData: formData } });
  };

  return (
    <div className="booking-container">
      <h2>🧾 Book Your Bike</h2>
      <form onSubmit={handleSubmit}>
        <label>Proof Type:</label>
        <select name="proofId" onChange={handleChange} required>
          <option value="">Select</option>
          <option value="Aadhaar">Aadhaar</option>
          <option value="Driving License">Driving License</option>
          <option value="Passport">Passport</option>
        </select>

        <label>Aadhaar/Proof Number:</label>
        <input type="text" name="aadhaar" onChange={handleChange} required />

        <label>Upload Photo:</label>
        <input
          type="file"
          name="photo"
          accept="image/*"
          onChange={handleChange}
          required
        />

        <label>Phone Number:</label>
        <input type="tel" name="phone" onChange={handleChange} required />

        <label>Email:</label>
        <input type="email" name="email" onChange={handleChange} required />

        <label>Duration (Days):</label>
        <input type="number" name="days" onChange={handleChange} required />

        <label>Date Taken:</label>
        <input type="date" name="startDate" onChange={handleChange} required />

        <label>Delivery Date:</label>
        <input type="date" name="deliveryDate" onChange={handleChange} required />

        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
}

export default BookNow;
