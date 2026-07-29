import "../styles/MyBookings.css";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    FaSuitcase,
    FaPlane,
    FaHotel,
    FaSearch,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaTrash,
    FaEdit,
    FaEye,
    FaSpinner,
    FaTimesCircle,
    FaArrowRight,
    FaInfoCircle,
    FaFilter,
    FaChevronDown,
    FaChevronUp,
    FaTicketAlt,
    FaClock,
    FaCheckCircle,
    FaExclamationTriangle,
    FaUser,
    FaPhone,
    FaEnvelope,
    FaCreditCard,
    FaReceipt,
    FaPrint,
    FaShare,
    FaDownload,
    FaStar,
    FaStarHalf,
    FaRegStar,
    FaArrowLeft
} from "react-icons/fa";

import {
    createBooking,
    deleteBooking,
    getBookingById,
    getTripBookings,
    updateBooking
} from "../services/BookingService";
import { getActiveTrip, setActiveTrip } from "../utils/activeTrip";

export default function MyBookings() {
    const navigate = useNavigate();
    const location = useLocation();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("success");
    const [viewMode, setViewMode] = useState("grid");
    const [expandedBooking, setExpandedBooking] = useState(null);

    // Get the current trip ID
    const activeTrip = getActiveTrip();
    const currentTripId = activeTrip?.tripId ?? activeTrip?.id;

    useEffect(() => {
        if (location.state?.successMessage) {
            setMessage(location.state.successMessage);
            setMessageType("success");
            setTimeout(() => setMessage(""), 5000);
        }

        loadBookings();
        const refreshBookings = () => loadBookings();
        window.addEventListener("booking:updated", refreshBookings);
        return () => window.removeEventListener("booking:updated", refreshBookings);
    }, [location.state]);

    const loadBookings = async () => {
        try {
            setLoading(true);
            const activeTrip = getActiveTrip();
            const tripId = activeTrip?.tripId ?? activeTrip?.id;
            const response = tripId ? await getTripBookings(tripId) : { data: [] };
            const list = response.data?.bookings || response.data || [];
            // Enhance bookings with additional data
            const enhancedList = list.map(booking => ({
                ...booking,
                rating: (3.5 + Math.random() * 1.5).toFixed(1),
                image: getBookingImage(booking.bookingType || booking.type),
                duration: getBookingDuration(booking)
            }));
            setBookings(enhancedList);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load bookings right now.");
            setMessageType("error");
        } finally {
            setLoading(false);
        }
    };

    const getBookingImage = (type) => {
        const images = {
            flight: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=200&fit=crop",
            hotel: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=200&fit=crop",
            default: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=200&fit=crop"
        };
        return images[type?.toLowerCase()] || images.default;
    };

    const getBookingDuration = (booking) => {
        if (booking.startDate && booking.endDate) {
            const start = new Date(booking.startDate);
            const end = new Date(booking.endDate);
            const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
            return days > 0 ? `${days} days` : "1 day";
        }
        return "—";
    };

    const filteredBookings = useMemo(() => {
        return bookings.filter((booking) => {
            const title = (booking.title || booking.providerName || "").toLowerCase();
            const provider = (booking.providerName || "").toLowerCase();
            const matchesSearch = title.includes(search.toLowerCase()) || provider.includes(search.toLowerCase());
            const type = (booking.bookingType || booking.type || "").toString().toLowerCase();
            const status = (booking.status || "").toString().toLowerCase();
            const matchesFilter =
                filter === "All" ||
                (filter === "Flight" && (type === "flight" || type === "flights")) ||
                (filter === "Hotel" && (type === "hotel" || type === "hotels")) ||
                (filter === "Upcoming" && (status === "upcoming" || status === "confirmed")) ||
                (filter === "Completed" && status === "completed") ||
                (filter === "Cancelled" && status === "cancelled");

            return matchesSearch && matchesFilter;
        });
    }, [bookings, filter, search]);

    const summary = useMemo(() => {
        const total = bookings.length;
        const upcoming = bookings.filter((b) => 
            (b.status || "").toString().toLowerCase() === "confirmed" || 
            (b.status || "").toString().toLowerCase() === "upcoming"
        ).length;
        const completed = bookings.filter((b) => 
            (b.status || "").toString().toLowerCase() === "completed"
        ).length;
        const cancelled = bookings.filter((b) => 
            (b.status || "").toString().toLowerCase() === "cancelled"
        ).length;

        return { total, upcoming, completed, cancelled };
    }, [bookings]);

    const handleView = async (bookingId) => {
        try {
            const response = await getBookingById(bookingId);
            setSelectedBooking(response.data || {});
            setExpandedBooking(bookingId);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load booking details.");
            setMessageType("error");
        }
    };

    const handleUpdate = async (bookingId) => {
        try {
            const response = await updateBooking(bookingId, {
                status: "CONFIRMED"
            });
            setMessage(response.data?.message || "Booking updated successfully.");
            setMessageType("success");
            await loadBookings();
        } catch (error) {
            console.error(error);
            setMessage("Unable to update booking.");
            setMessageType("error");
        }
    };

    const handleDelete = async (bookingId) => {
        const confirmed = window.confirm("Delete this booking?");
        if (!confirmed) return;

        try {
            const response = await deleteBooking(bookingId);
            setMessage(response.data?.message || "Booking deleted successfully.");
            setMessageType("success");
            await loadBookings();
        } catch (error) {
            console.error(error);
            setMessage("Unable to delete booking.");
            setMessageType("error");
        }
    };

    // Handler for Next Budget button
    const handleNextToBudget = () => {
        if (!currentTripId) {
            alert("No active trip found. Please select a trip first.");
            return;
        }
        navigate(`/budget/${currentTripId}`);
    };

    const formatDate = (value) => {
        if (!value) return "—";
        try {
            return new Date(value).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
            });
        } catch {
            return value;
        }
    };

    const getStatusClass = (status) => String(status || "Upcoming").toLowerCase();

    const getStatusIcon = (status) => {
        const statusLower = String(status || "Upcoming").toLowerCase();
        switch (statusLower) {
            case "confirmed":
            case "upcoming":
                return <FaCheckCircle className="status-icon confirmed" />;
            case "completed":
                return <FaCheckCircle className="status-icon completed" />;
            case "cancelled":
                return <FaTimesCircle className="status-icon cancelled" />;
            default:
                return <FaClock className="status-icon pending" />;
        }
    };

    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
        
        return (
            <>
                {[...Array(fullStars)].map((_, i) => (
                    <FaStar key={`full-${i}`} className="star filled" />
                ))}
                {halfStar && <FaStarHalf className="star half" />}
                {[...Array(emptyStars)].map((_, i) => (
                    <FaRegStar key={`empty-${i}`} className="star empty" />
                ))}
            </>
        );
    };

    return (
        <div className="bookings-page">
            {/* Background Decoration */}
            <div className="bookings-bg-decoration">
                <div className="bg-shape shape-1"></div>
                <div className="bg-shape shape-2"></div>
                <div className="bg-shape shape-3"></div>
            </div>

            <div className="bookings-container">
                {/* Hero Section */}
                <div className="bookings-hero">
                    <div className="hero-content">
                        <p className="eyebrow">✈️ TripVibe Travel Desk</p>
                        <h1>My Bookings</h1>
                        <p className="hero-subtitle">
                            Manage flights, hotels and every travel reservation from one elegant dashboard.
                        </p>
                    </div>
                    <div className="hero-actions">
                        <button 
                            className="primary-btn" 
                            onClick={() => navigate("/trips")}
                            aria-label="Go back to trips"
                        >
                            <FaArrowRight /> Back to Trips
                        </button>
                    </div>
                </div>

                {/* Message Banner */}
                {message && (
                    <div className={`status-banner ${messageType}`}>
                        <FaInfoCircle />
                        {message}
                        <button className="banner-close" onClick={() => setMessage("")}>×</button>
                    </div>
                )}

                {/* Summary Grid */}
                <div className="summary-grid">
                    <div className="summary-card total">
                        <div className="summary-icon purple"><FaSuitcase /></div>
                        <div className="summary-details">
                            <p>Total Bookings</p>
                            <h3>{summary.total}</h3>
                        </div>
                    </div>
                    <div className="summary-card upcoming">
                        <div className="summary-icon blue"><FaPlane /></div>
                        <div className="summary-details">
                            <p>Upcoming Trips</p>
                            <h3>{summary.upcoming}</h3>
                        </div>
                    </div>
                    <div className="summary-card completed">
                        <div className="summary-icon green"><FaCalendarAlt /></div>
                        <div className="summary-details">
                            <p>Completed Trips</p>
                            <h3>{summary.completed}</h3>
                        </div>
                    </div>
                    <div className="summary-card cancelled">
                        <div className="summary-icon red"><FaTimesCircle /></div>
                        <div className="summary-details">
                            <p>Cancelled Bookings</p>
                            <h3>{summary.cancelled}</h3>
                        </div>
                    </div>
                </div>

                {/* Quick Action Cards */}
                <div className="action-grid">
                    <button className="action-card flight-card" onClick={() => {
                        const activeTrip = getActiveTrip();
                        const tripId = activeTrip?.tripId ?? activeTrip?.id;
                        if (!tripId) {
                            navigate("/dashboard");
                            return;
                        }
                        navigate(`/flights/${tripId}`);
                    }}>
                        <FaPlane className="action-icon" />
                        <div>
                            <h3>Book a Flight</h3>
                            <p>Search and reserve your next journey.</p>
                        </div>
                        <FaArrowRight className="action-arrow" />
                    </button>
                    <button className="action-card hotel-card" onClick={() => {
                        const activeTrip = getActiveTrip();
                        const tripId = activeTrip?.tripId ?? activeTrip?.id;
                        if (!tripId) {
                            navigate("/dashboard");
                            return;
                        }
                        navigate(`/hotels/${tripId}`);
                    }}>
                        <FaHotel className="action-icon" />
                        <div>
                            <h3>Book a Hotel</h3>
                            <p>Choose a perfect stay for your itinerary.</p>
                        </div>
                        <FaArrowRight className="action-arrow" />
                    </button>
                </div>

                {/* Controls */}
                <div className="controls-card">
                    <div className="search-box">
                        <FaSearch className="search-icon" />
                        <input 
                            value={search} 
                            onChange={(e) => setSearch(e.target.value)} 
                            placeholder="Search by title, provider, or destination..." 
                        />
                    </div>
                    <div className="controls-right">
                        <div className="filter-wrapper">
                            <FaFilter className="filter-icon" />
                            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                                <option value="All">All Bookings</option>
                                <option value="Flight">✈️ Flight</option>
                                <option value="Hotel">🏨 Hotel</option>
                                <option value="Upcoming">🟢 Upcoming</option>
                                <option value="Completed">✅ Completed</option>
                                <option value="Cancelled">❌ Cancelled</option>
                            </select>
                        </div>
                        <div className="view-toggle">
                            <button 
                                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                                onClick={() => setViewMode('grid')}
                            >
                                ⊞
                            </button>
                            <button 
                                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                                onClick={() => setViewMode('list')}
                            >
                                ☰
                            </button>
                        </div>
                    </div>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="loading-state">
                        <FaSpinner className="spin" />
                        <p>Loading your bookings...</p>
                    </div>
                ) : filteredBookings.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📋</div>
                        <h3>No Bookings Found</h3>
                        <p>Try adjusting your search or filters</p>
                        <button className="reset-btn" onClick={() => { setSearch(""); setFilter("All"); }}>
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className={`booking-list ${viewMode === 'grid' ? 'grid-view' : 'list-view'}`}>
                        {filteredBookings.map((booking) => (
                            <div 
                                className={`booking-card ${expandedBooking === (booking.bookingId || booking.id) ? 'expanded' : ''}`}
                                key={booking.bookingId || booking.id}
                            >
                                {/* Card Header */}
                                <div className="booking-card-head">
                                    <div className="booking-type-badge">
                                        {(booking.bookingType || booking.type || "Booking").toLowerCase() === "flight" ? (
                                            <FaPlane />
                                        ) : (booking.bookingType || booking.type || "Booking").toLowerCase() === "hotel" ? (
                                            <FaHotel />
                                        ) : (
                                            <FaTicketAlt />
                                        )}
                                        <span>{booking.bookingType || booking.type || "Booking"}</span>
                                    </div>
                                    <span className={`status-pill ${getStatusClass(booking.status)}`}>
                                        {getStatusIcon(booking.status)}
                                        {booking.status || "Upcoming"}
                                    </span>
                                </div>

                                {/* Card Body */}
                                <div className="booking-card-body">
                                    <div className="booking-image">
                                        <img src={booking.image} alt={booking.title} />
                                        {booking.rating && (
                                            <div className="booking-rating">
                                                {renderStars(parseFloat(booking.rating))}
                                                <span>{booking.rating}</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="booking-info">
                                        <h3>{booking.title || "Travel Booking"}</h3>
                                        <p className="booking-provider">
                                            <FaMapMarkerAlt />
                                            {booking.providerName || "Travel Partner"}
                                        </p>
                                        <div className="booking-meta">
                                            <div className="meta-item">
                                                <FaCalendarAlt />
                                                <span>{formatDate(booking.startDate || booking.bookingDate)}</span>
                                            </div>
                                            <div className="meta-item">
                                                <FaClock />
                                                <span>{booking.duration || "—"}</span>
                                            </div>
                                            <div className="meta-item">
                                                <FaTicketAlt />
                                                <span>{booking.bookingReference || "REF-" + (booking.id || "000")}</span>
                                            </div>
                                        </div>
                                        <p className="booking-notes">{booking.notes || "Your reservation is ready for the next step in the journey."}</p>
                                    </div>
                                </div>

                                {/* Card Footer */}
                                <div className="booking-card-foot">
                                    <div className="price-section">
                                        <span className="price-label">Total Amount</span>
                                        <span className="price-amount">
                                            {booking.currency || "₹"} {Number(booking.amount || 0).toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="booking-actions">
                                        <button 
                                            className="action-btn view" 
                                            onClick={() => {
                                                if (expandedBooking === (booking.bookingId || booking.id)) {
                                                    setExpandedBooking(null);
                                                    setSelectedBooking(null);
                                                } else {
                                                    handleView(booking.bookingId || booking.id);
                                                }
                                            }}
                                        >
                                            {expandedBooking === (booking.bookingId || booking.id) ? <FaChevronUp /> : <FaEye />}
                                            {expandedBooking === (booking.bookingId || booking.id) ? "Hide" : "View"}
                                        </button>
                                        <button className="action-btn edit" onClick={() => handleUpdate(booking.bookingId || booking.id)}>
                                            <FaEdit /> Edit
                                        </button>
                                        <button className="action-btn delete" onClick={() => handleDelete(booking.bookingId || booking.id)}>
                                            <FaTrash /> Delete
                                        </button>
                                    </div>
                                </div>

                                {/* Expanded Details */}
                                {expandedBooking === (booking.bookingId || booking.id) && selectedBooking && (
                                    <div className="booking-detail-expand">
                                        <div className="detail-grid">
                                            <div className="detail-item">
                                                <span className="detail-label">Booking ID</span>
                                                <span className="detail-value">{selectedBooking.bookingId || selectedBooking.id}</span>
                                            </div>
                                            <div className="detail-item">
                                                <span className="detail-label">Trip ID</span>
                                                <span className="detail-value">#{selectedBooking.tripId || getActiveTrip()?.tripId || getActiveTrip()?.id || "—"}</span>
                                            </div>
                                            <div className="detail-item">
                                                <span className="detail-label">Provider</span>
                                                <span className="detail-value">{selectedBooking.providerName || "Travel Partner"}</span>
                                            </div>
                                            <div className="detail-item">
                                                <span className="detail-label">Reference</span>
                                                <span className="detail-value">{selectedBooking.bookingReference || selectedBooking.reference || "—"}</span>
                                            </div>
                                            <div className="detail-item">
                                                <span className="detail-label">Booked On</span>
                                                <span className="detail-value">{formatDate(selectedBooking.bookingDate)}</span>
                                            </div>
                                            <div className="detail-item">
                                                <span className="detail-label">Dates</span>
                                                <span className="detail-value">
                                                    {formatDate(selectedBooking.startDate || selectedBooking.bookingDate)} → {formatDate(selectedBooking.endDate || selectedBooking.startDate || selectedBooking.bookingDate)}
                                                </span>
                                            </div>
                                            <div className="detail-item full">
                                                <span className="detail-label">Notes</span>
                                                <span className="detail-value">{selectedBooking.notes || "No additional notes"}</span>
                                            </div>
                                        </div>

                                        <div className="detail-actions">
                                            <button className="detail-action-btn">
                                                <FaPrint /> Print
                                            </button>
                                            <button className="detail-action-btn">
                                                <FaDownload /> Download
                                            </button>
                                            <button className="detail-action-btn">
                                                <FaShare /> Share
                                            </button>
                                            <button className="detail-action-btn">
                                                <FaReceipt /> Receipt
                                            </button>
                                        </div>

                                        <div className="timeline-card">
                                            <h4>Trip Timeline</h4>
                                            <div className="timeline">
                                                <div className="timeline-item">
                                                    <div className="timeline-dot"></div>
                                                    <div>
                                                        <h5>Booking Created</h5>
                                                        <p>{formatDate(selectedBooking.bookingDate)} — Reservation confirmed</p>
                                                    </div>
                                                </div>
                                                <div className="timeline-item">
                                                    <div className="timeline-dot"></div>
                                                    <div>
                                                        <h5>Travel Period</h5>
                                                        <p>{formatDate(selectedBooking.startDate || selectedBooking.bookingDate)} — Trip begins</p>
                                                    </div>
                                                </div>
                                                <div className="timeline-item">
                                                    <div className="timeline-dot"></div>
                                                    <div>
                                                        <h5>Completion</h5>
                                                        <p>{formatDate(selectedBooking.endDate || selectedBooking.startDate || selectedBooking.bookingDate)} — Trip ends</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Navigation Buttons - ADDED */}
                <div className="bookings-navigation">
                    <button
                        className="back-btn"
                        onClick={() => navigate(`/hotels/${currentTripId}`)}
                        aria-label="Go back to hotels page"
                    >
                        <FaArrowLeft /> Back
                    </button>
                    <button
                        className="next-btn"
                        onClick={handleNextToBudget}
                        aria-label="Go to budget page"
                    >
                        Next: Budget <FaArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}