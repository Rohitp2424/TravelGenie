import "../styles/Booking.css";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaPlane,
    FaHotel,
    FaSearch,
    FaSuitcaseRolling
} from "react-icons/fa";

import { getTripBookings } from "../services/BookingService";

export default function Bookings() {

    const navigate = useNavigate();
    const { tripId } = useParams();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadBookings();
    }, [tripId]);

    const loadBookings = async () => {

        try {

            setLoading(true);

            const response = await getTripBookings(tripId);

            console.log("Bookings Response", response.data);

            setBookings(response.data.bookings || []);

        }

        catch (err) {

            console.error(err);

            setError("Unable to load bookings.");

        }

        finally {

            setLoading(false);

        }

    };

    /* ==============================
       Dashboard Statistics
    ============================== */

    const totalBookings = bookings.length;

    const totalFlights = bookings.filter(
        booking => booking.bookingType === "FLIGHT"
    ).length;

    const totalHotels = bookings.filter(
        booking => booking.bookingType === "HOTEL"
    ).length;

    const upcomingBookings = bookings.filter(
        booking => booking.status === "CONFIRMED"
    ).length;

    /* ==============================
       Search
    ============================== */

    const filteredBookings = bookings.filter((booking) => {

        const keyword = search.toLowerCase();

        return (

            booking.title?.toLowerCase().includes(keyword) ||

            booking.providerName?.toLowerCase().includes(keyword) ||

            booking.bookingType?.toLowerCase().includes(keyword)

        );

    });

    if (loading) {

        return (

            <div className="bookings-page">

                <h2>Loading bookings...</h2>

            </div>

        );

    }

    if (error) {

        return (

            <div className="bookings-page">

                <h2>{error}</h2>

            </div>

        );

    }

    return (

        <div className="bookings-page">

            {/* ================= Header ================= */}

            <div className="bookings-header">

                <div>

                    <h1>My Bookings</h1>

                    <p>

                        Manage all your flight and hotel bookings.

                    </p>

                </div>

                <div className="booking-actions">

                    <button
                        className="flight-btn"
                        onClick={() => navigate("/flights")}
                    >

                        <FaPlane />

                        Book Flight

                    </button>

                    <button
                        className="hotel-btn"
                        onClick={() => navigate("/hotels")}
                    >

                        <FaHotel />

                        Book Hotel

                    </button>

                </div>

            </div>

            {/* ================= Statistics ================= */}

            <div className="booking-stats">

                <div className="stat-card">

                    <h3>{totalBookings}</h3>

                    <span>Total Bookings</span>

                </div>

                <div className="stat-card">

                    <h3>{totalFlights}</h3>

                    <span>Flights</span>

                </div>

                <div className="stat-card">

                    <h3>{totalHotels}</h3>

                    <span>Hotels</span>

                </div>

                <div className="stat-card">

                    <h3>{upcomingBookings}</h3>

                    <span>Confirmed</span>

                </div>

            </div>

            {/* ================= Search ================= */}

            <div className="booking-search">

                <FaSearch />

                <input

                    type="text"

                    placeholder="Search bookings..."

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                />

            </div>

            {/* ================= Empty State ================= */}

            {

                filteredBookings.length === 0 ?

                (

                    <div className="empty-bookings">

                        <FaSuitcaseRolling className="empty-icon" />

                        <h2>No Bookings Found</h2>

                        <p>

                            Start planning your next journey by booking a flight or hotel.

                        </p>

                        <div className="empty-buttons">

                            <button
                                className="flight-btn"
                                onClick={() => navigate("/flights")}
                            >

                                <FaPlane />

                                Book Flight

                            </button>

                            <button
                                className="hotel-btn"
                                onClick={() => navigate("/hotels")}
                            >

                                <FaHotel />

                                Book Hotel

                            </button>

                        </div>

                    </div>

                )

                :

                (

                    <div className="booking-list">

                        {

                            filteredBookings.map((booking) => (

                                <div
                                    key={booking.bookingId}
                                    className="booking-card"
                                >

                                    <h3>

                                        {booking.title}

                                    </h3>

                                    <p>

                                        <strong>Provider:</strong>

                                        {" "}

                                        {booking.providerName}

                                    </p>

                                    <p>

                                        <strong>Type:</strong>

                                        {" "}

                                        {booking.bookingType}

                                    </p>

                                    <p>

                                        <strong>Travel Date:</strong>

                                        {" "}

                                        {booking.startDate}

                                    </p>

                                    <p>

                                        <strong>Amount:</strong>

                                        {" "}

                                        ₹{booking.amount}

                                        {" "}

                                        {booking.currency}

                                    </p>

                                    <span className="booking-status">

                                        {booking.status}

                                    </span>

                                </div>

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}