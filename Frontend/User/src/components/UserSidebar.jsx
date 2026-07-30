import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

import {
  FaHome,
  FaMapMarkedAlt,
  FaPlaneDeparture,
  FaSuitcase,
  FaWallet,
  FaHeart,
  FaBell,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const menuItems = [
  {
    name: "Dashboard",
    path: "/user-dashboard",
    icon: <FaHome />,
  },
  {
    name: "Destinations",
    path: "/user-destinations",
    icon: <FaMapMarkedAlt />,
  },
  {
    name: "Plan Trip",
    path: "/plan-trip",
    icon: <FaPlaneDeparture />,
  },
  {
    name: "My Bookings",
    path: "/my-bookings",
    icon: <FaSuitcase />,
  },
  {
    name: "Budget Tracker",
    path: "/budget-tracker",
    icon: <FaWallet />,
  },
  {
    name: "Wishlist",
    path: "/wishlist",
    icon: <FaHeart />,
  },
  {
    name: "Notifications",
    path: "/notifications",
    icon: <FaBell />,
  },
  {
    name: "Profile",
    path: "/user-profile",
    icon: <FaUser />,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <FaCog />,
  },
];

export default function UserSidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <FaPlaneDeparture className="sidebar-logo-icon" />
        <h2>TripVibe</h2>
      </div>

      <ul>
        {menuItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? "menu active" : "menu"
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>

      <button className="logout-btn">
        <FaSignOutAlt />
        Logout
      </button>
    </div>
  );
}