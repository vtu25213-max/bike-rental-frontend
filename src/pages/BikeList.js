import React from "react";
import "./Bikes.css";
import { Link } from "react-router-dom";

function Bikes() {
  const bikes = [
    {
      id: 1,
      name: "Royal Enfield Himalayan 450",
      image:
        "https://bd.gaadicdn.com/processedimages/royal-enfield/himalayan-450/source/himalayan-450665d6a790bcd3.jpg",
      price: "₹1,999/day",
      desc: "Adventure-ready beast with power and comfort for any terrain.",
    },
    {
      id: 2,
      name: "KTM Duke 390",
      image:
        "https://bd.gaadicdn.com/processedimages/ktm/duke-390/source/duke-390675568595e09b.jpg",
      price: "₹1,499/day",
      desc: "Street king with unmatched acceleration and sharp control.",
    },
    {
      id: 3,
      name: "TVS iQube Electric",
      image:
        "https://bd.gaadicdn.com/processedimages/tvs/iqube-electric/source/iqube-electric60b8b17c7a8d3.jpg",
      price: "₹999/day",
      desc: "Smart, silent, and eco-friendly for your city rides.",
    },
    {
      id: 4,
      name: "Yamaha R15 V4",
      image:
        "https://bd.gaadicdn.com/processedimages/yamaha/yamaha-r15-v4/source/yamaha-r15-v466a76cb0d47e4.jpg",
      price: "₹1,799/day",
      desc: "Sporty design with excellent handling and performance.",
    },
  ];

  return (
    <div className="bikes-container">
      <h1 className="bikes-title">🏍️ Available Bikes for Rent</h1>

      <div className="bikes-grid">
        {bikes.map((bike, index) => (
          <div
            key={bike.id}
            className="bike-card"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <img src={bike.image} alt={bike.name} className="bike-image" />
            <h3>{bike.name}</h3>
            <p>{bike.desc}</p>
            <p className="bike-price">{bike.price}</p>
            <Link to="/book-now" state={{ bike }} className="book-btn">
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bikes;
