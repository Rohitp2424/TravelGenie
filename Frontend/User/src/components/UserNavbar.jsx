import { Link } from "react-router-dom";
import { FaPlaneDeparture } from "react-icons/fa";
import "../styles/UserNavbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <FaPlaneDeparture className="logo-icon"/>
        <span>TripVibe</span>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/destinations">Destinations</Link></li>
        <li><Link to="/plan-trip">Plan Trip</Link></li>
        <li><Link to="/bookings">Bookings</Link></li>
        <li><Link to="/offers">Offers</Link></li>
        <li><Link to="/about">About Us</Link></li>
      </ul>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/register" className="register-btn">
          Register
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;