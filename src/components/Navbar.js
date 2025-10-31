import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
        <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>Login</Link>
        <Link to="/register" className={location.pathname === '/register' ? 'active' : ''}>Register</Link>
        <Link to="/bikes" className={location.pathname === '/bikes' ? 'active' : ''}>Bikes</Link>
        <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>Dashboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;
