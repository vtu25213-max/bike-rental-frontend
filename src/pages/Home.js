import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  const bikes = [
    {
      name: "Mountain Bikes",
      img: "https://gaadiwaadi.com/wp-content/uploads/2023/11/All-New-Royal-Enfield-Himalayan-450-2.jpg",
      quote: "Ride beyond limits — the mountain awaits your courage.",
      path: "/bikes/mountain",
    },
    {
      name: "Racing Bikes",
      img: "https://www.team-bhp.com/sites/default/files/styles/check_extra_large_for_review/public/IMG_4311_1.jpg",
      quote: "Speed is not just movement — it’s a heartbeat on wheels.",
      path: "/bikes/racing",
    },
    {
      name: "Electric Bikes",
      img: "https://i0.wp.com/thereviewstories.com/wp-content/uploads/2023/02/Ultraviolette-F77.jpg?ssl=1",
      quote: "Silent power, unstoppable ride — the future is electric.",
      path: "/bikes/electric",
    },
  ];

  return (
    <div className="home-container">
      <div className="welcome-banner">
        <h1>Welcome, Rider! 🏍️</h1>
        <p>Book your dream ride — adventure begins here!</p>
      </div>

      <div className="bike-section">
        {bikes.map((bike, index) => (
          <div key={index} className="bike-card">
            <img src={bike.img} alt={bike.name} className="bike-image" />
            <h2>{bike.name}</h2>
            <p className="quote">{bike.quote}</p>
            <button className="rent-btn" onClick={() => navigate(bike.path)}>
              Rent Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
