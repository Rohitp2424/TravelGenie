import "../styles/TripDashboard.css";
import { useNavigate } from "react-router-dom";
import {
    FaPlusCircle,
    FaSuitcaseRolling,
    FaEdit,
    FaTrashAlt,
    FaMapMarkedAlt
} from "react-icons/fa";

export default function TripDashboard() {

    const navigate = useNavigate();

    const cards = [
        {
            title: "Create Trip",
            description: "Plan a new trip and start building your itinerary.",
            icon: <FaPlusCircle />,
            color: "#2563eb",
            path: "/plan-trip"
        },
        {
            title: "View Trips",
            description: "View all your planned and completed trips.",
            icon: <FaSuitcaseRolling />,
            color: "#10b981",
            path: "/trips"
        },
        {
            title: "Update Trip",
            description: "Modify trip details like budget, destination and dates.",
            icon: <FaEdit />,
            color: "#f59e0b",
            path: "/trips"
        },
        {
            title: "Delete Trip",
            description: "Remove trips that are no longer required.",
            icon: <FaTrashAlt />,
            color: "#ef4444",
            path: "/trips"
        },
        {
            title: "Trip Planner",
            description: "Manage itinerary, hotels, flights and activities.",
            icon: <FaMapMarkedAlt />,
            color: "#7c3aed",
            path: "/trips"
        }
    ];

    return (

        <div className="trip-dashboard">

            <div className="dashboard-header">

                <h1>Trip Management</h1>

                <p>
                    Organize your journeys from planning to completion.
                </p>

            </div>

            <div className="dashboard-grid">

                {cards.map((card, index) => (

                    <div
                        key={index}
                        className="dashboard-card"
                        onClick={() => navigate(card.path)}
                    >

                        <div
                            className="dashboard-icon"
                            style={{ background: card.color }}
                        >
                            {card.icon}
                        </div>

                        <h3>{card.title}</h3>

                        <p>{card.description}</p>

                        <button>
                            Open →
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );

}