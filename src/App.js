import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BookNow from "./pages/BookNow";
import Success from "./pages/Success"; // ✅ general success
import BookingSuccess from "./pages/BookingSuccess"; // ✅ booking details
import Bikes from "./pages/Bikes";
import Dashboard from "./pages/Dashboard";
import MountainDetails from "./pages/MountainDetails";
import RacingDetails from "./pages/RacingDetails";
import ElectricDetails from "./pages/ElectricDetails";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-now" element={<BookNow />} />
        <Route path="/success" element={<Success />} /> {/* ✅ general success */}
        <Route path="/booking-success" element={<BookingSuccess />} /> {/* ✅ booking details */}
        <Route path="/bikes" element={<Bikes />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bikes/mountain" element={<MountainDetails />} />
        <Route path="/bikes/racing" element={<RacingDetails />} />
        <Route path="/bikes/electric" element={<ElectricDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
