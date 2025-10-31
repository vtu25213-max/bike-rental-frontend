import React from "react";
import "./Bikes.css";
import { Link } from "react-router-dom";

function Bikes() {
  const bikes = [
    {
      id: 1,
      name: "Royal Enfield Himalayan 450",
      image:
        "https://www.motoo.com.br/fotos/2023/11/1280_960/royal-enfield_himalayan-450_2024_19_02112023_56776_1280_960.jpg",
      price: "₹1,999/day",
      desc: "Adventure-ready beast with power and comfort for any terrain.",
    },
    {
      id: 2,
      name: "KTM Duke 390",
      image:
        "https://www.team-bhp.com/sites/default/files/styles/check_extra_large_for_review/public/IMG_4311.jpg",
      price: "₹1,499/day",
      desc: "Street king with unmatched acceleration and sharp control.",
    },
    {
      id: 3,
      name: "TVS iQube Electric",
      image:
        "https://electricvehicles.in/wp-content/uploads/2023/05/Ultraviolette-Automotive-F77-071220221608.jpg",
      price: "₹999/day",
      desc: "Smart, silent, and eco-friendly for your city rides.",
    },
    {
      id: 4,
      name: "Yamaha R15 V4",
      image:
        "https://asset.kompas.com/crops/bYifehx4yepsoNRp_qJ_LM2q2v0=/96x0:960x576/1200x800/data/photo/2024/01/12/65a0f3a3a283b.jpg",
      price: "₹1,799/day",
      desc: "Sporty design with excellent handling and performance.",
    },
  ];

  return (
    <div className="bikes-container">
      <h1 className="bikes-title">🏍️ Available Bikes for Rent</h1>

      <div className="bikes-grid">
        {bikes.map((bike) => (
          <div key={bike.id} className="bike-card">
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
