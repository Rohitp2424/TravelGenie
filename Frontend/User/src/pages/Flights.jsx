import { useEffect, useState } from "react";
import "../styles/Flights.css";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaPlaneDeparture,
    FaPlaneArrival,
    FaCalendarAlt,
    FaUsers,
    FaSearch,
    FaClock,
    FaArrowRight,
    FaArrowLeft,
    FaWifi,
    FaUtensils,
    FaFilm,
    FaBatteryFull,
    FaSuitcase,
    FaCheckCircle,
    FaSpinner,
    FaPlane,
    FaMapPin,
    FaStar,
    FaExchangeAlt,
    FaClock as FaClockIcon,
    FaInfoCircle
} from "react-icons/fa";
import ProgressBar from "../components/ProgressBar";

import { searchFlights } from "../services/FlightService";
import { createBooking } from "../services/BookingService";
import { markTripModule, readTripProgress, updateTripProgress } from "../utils/tripProgress";
import { getActiveTrip } from "../utils/activeTrip";

export default function Flights() {
    const navigate = useNavigate();
    const { tripId } = useParams();
    const activeTrip = getActiveTrip();
    const currentTripId = tripId || activeTrip?.tripId || activeTrip?.id;

    const [searchRequest, setSearchRequest] = useState({
        origin: "",
        destination: "",
        departureDate: "",
        adults: 1,
        cabinClass: "ECONOMY"
    });

    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedFlight, setSelectedFlight] = useState(null);
    const [bookingState, setBookingState] = useState({ 
        isSubmitting: false, 
        successMessage: "", 
        errorMessage: "" 
    });
    const [showFilters, setShowFilters] = useState(false);
    const [sortBy, setSortBy] = useState("price");

    useEffect(() => {
        const defaultSearch = {
            origin: "DEL",
            destination: "BLR",
            departureDate: new Date(Date.now() + 86400000).toISOString().split("T")[0],
            adults: 1,
            cabinClass: "ECONOMY"
        };
        setSearchRequest((prev) => ({ ...prev, ...defaultSearch }));
        searchFlightsRequest(defaultSearch);
    }, []);

    const searchFlightsRequest = async (request) => {
        try {
            setLoading(true);
            setSelectedFlight(null);
            const response = await searchFlights(request);
            // Add mock amenities and details
            const enhancedFlights = (response.data || []).map(flight => ({
                ...flight,
                amenities: getRandomAmenities(),
                stops: Math.floor(Math.random() * 2),
                duration: `${Math.floor(Math.random() * 5) + 2}h ${Math.floor(Math.random() * 60)}m`,
                departureTime: `${Math.floor(Math.random() * 12) + 6}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
                arrivalTime: `${Math.floor(Math.random() * 12) + 6}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
                rating: (3.5 + Math.random() * 1.5).toFixed(1),
                reviews: Math.floor(Math.random() * 500) + 50,
                flightNumber: `AI-${String(Math.floor(Math.random() * 9000) + 1000)}`,
                terminal: Math.floor(Math.random() * 3) + 1,
                gate: String.fromCharCode(65 + Math.floor(Math.random() * 10)) + Math.floor(Math.random() * 20) + 1
            }));
            setFlights(enhancedFlights);
        } catch (error) {
            console.log(error);
            alert("Unable to fetch flights.");
        } finally {
            setLoading(false);
        }
    };

    const getRandomAmenities = () => {
        const allAmenities = [
            { icon: <FaWifi />, label: "Wi-Fi" },
            { icon: <FaUtensils />, label: "Meals" },
            { icon: <FaFilm />, label: "Entertainment" },
            { icon: <FaBatteryFull />, label: "Power" }
        ];
        const count = Math.floor(Math.random() * 3) + 1;
        const shuffled = allAmenities.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSearchRequest({
            ...searchRequest,
            [name]: value
        });
    };

    const handleSearchFlights = async () => {
        const request = {
            ...searchRequest,
            departureDate: searchRequest.departureDate || new Date(Date.now() + 86400000).toISOString().split("T")[0]
        };
        await searchFlightsRequest(request);
    };

    const handleSelectFlight = async (flight) => {
        try {
            if (!currentTripId) {
                setBookingState({ 
                    isSubmitting: false, 
                    successMessage: "", 
                    errorMessage: "Select a trip before booking a flight." 
                });
                return;
            }

            setSelectedFlight(flight.id || flight.flightNumber);
            setBookingState({ isSubmitting: true, successMessage: "", errorMessage: "" });

            const payload = {
                tripId: Number(currentTripId),
                bookingType: "FLIGHT",
                title: `${flight.origin || searchRequest.origin || "DEL"} → ${flight.destination || searchRequest.destination || "BLR"}`,
                providerName: flight.airline || "Flight Partner",
                bookingReference: `FL-${Date.now()}`,
                bookingDate: new Date().toISOString(),
                startDate: flight.departureDate || searchRequest.departureDate || new Date().toISOString(),
                endDate: flight.departureDate || searchRequest.departureDate || new Date().toISOString(),
                amount: Number(flight.price || 0),
                currency: flight.currency || "INR",
                status: "CONFIRMED",
                notes: `${flight.flightNumber || "Flight"} · ${flight.origin || searchRequest.origin} to ${flight.destination || searchRequest.destination}`
            };

            await createBooking(payload);
            updateTripProgress(currentTripId, {
                selectedFlight: flight,
                tripStatus: "In Progress"
            });
            markTripModule(currentTripId, "flights");

            setTimeout(() => {
                navigate(`/bookings/${tripId}`, {
                    replace: true,
                    state: { successMessage: "Flight booking created successfully." }
                });
            }, 500);
        } catch (error) {
            console.error("Flight booking error:", error);
            const backendMessage = error?.response?.data?.message || "Unable to save booking. Please try again.";
            setBookingState({ 
                isSubmitting: false, 
                successMessage: "", 
                errorMessage: backendMessage 
            });
            setSelectedFlight(null);
        }
    };

    const getSortedFlights = () => {
        const sorted = [...flights];
        if (sortBy === "price") {
            sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
        } else if (sortBy === "duration") {
            sorted.sort((a, b) => (a.duration || "").localeCompare(b.duration || ""));
        } else if (sortBy === "rating") {
            sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        }
        return sorted;
    };

    return (
        <div className="flights-page">
            {/* Background Decoration */}
            <div className="flights-bg-decoration">
                <div className="bg-shape shape-1"></div>
                <div className="bg-shape shape-2"></div>
                <div className="bg-shape shape-3"></div>
            </div>

            <div className="flights-container-main">
                {/* Progress Section */}
                <div className="progress-section">
                    <div className="progress-header">
                        <div className="progress-title">
                            <h3>
                                <FaPlaneDeparture className="section-icon" />
                                Book Flights
                            </h3>
                            <p>Find and book the best flights for your trip</p>
                        </div>
                        <div className="progress-step">Step 3 of 6</div>
                    </div>
                    <ProgressBar currentStep={3} />
                </div>

                {/* Messages */}
                {bookingState.successMessage && (
                    <div className="success-message">
                        <FaCheckCircle /> {bookingState.successMessage}
                    </div>
                )}
                {bookingState.errorMessage && (
                    <div className="error-message">
                        <FaInfoCircle /> {bookingState.errorMessage}
                    </div>
                )}

                {/* Search Form */}
                <div className="search-section">
                    <div className="search-card">
                        <div className="search-header">
                            <h3>
                                <FaSearch className="search-icon" />
                                Search Flights
                            </h3>
                            <span className="search-subtitle">Find the best deals</span>
                        </div>
                        <div className="search-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>
                                        <FaPlaneDeparture className="input-icon" />
                                        From
                                    </label>
                                    <input
                                        type="text"
                                        name="origin"
                                        placeholder="City or Airport"
                                        value={searchRequest.origin}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>
                                        <FaPlaneArrival className="input-icon" />
                                        To
                                    </label>
                                    <input
                                        type="text"
                                        name="destination"
                                        placeholder="City or Airport"
                                        value={searchRequest.destination}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>
                                        <FaCalendarAlt className="input-icon" />
                                        Departure
                                    </label>
                                    <input
                                        type="date"
                                        name="departureDate"
                                        value={searchRequest.departureDate}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>
                                        <FaUsers className="input-icon" />
                                        Passengers
                                    </label>
                                    <input
                                        type="number"
                                        name="adults"
                                        min="1"
                                        max="9"
                                        value={searchRequest.adults}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="form-actions">
                                <button 
                                    className="search-btn"
                                    onClick={handleSearchFlights}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <><FaSpinner className="spinner" /> Searching...</>
                                    ) : (
                                        <><FaSearch /> Search Flights</>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Header */}
                {!loading && flights.length > 0 && (
                    <div className="results-header">
                        <div className="results-info">
                            <h3>{flights.length} Flights Found</h3>
                            <span>Showing the best options for your trip</span>
                        </div>
                        <div className="results-controls">
                            <div className="sort-control">
                                <label>Sort by:</label>
                                <select 
                                    value={sortBy} 
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="price">Price</option>
                                    <option value="duration">Duration</option>
                                    <option value="rating">Rating</option>
                                </select>
                            </div>
                            <button 
                                className="filter-toggle"
                                onClick={() => setShowFilters(!showFilters)}
                            >
                                <FaSearch /> Filters
                            </button>
                        </div>
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className="loading-state">
                        <div className="loading-spinner"></div>
                        <p>Searching for the best flights...</p>
                    </div>
                )}

                {/* Flights Grid */}
                {!loading && (
                    <div className="flights-grid">
                        {getSortedFlights().map((flight, index) => (
                            <div 
                                className={`flight-card ${selectedFlight === (flight.id || flight.flightNumber) ? 'selected' : ''}`}
                                key={index}
                            >
                                <div className="flight-card-header">
                                    <div className="airline-info">
                                        <div className="airline-icon">
                                            <FaPlane />
                                        </div>
                                        <div>
                                            <h4>{flight.airline || "Airline"}</h4>
                                            <span className="flight-number">{flight.flightNumber}</span>
                                        </div>
                                    </div>
                                    <div className="flight-rating">
                                        <FaStar className="star" />
                                        <span>{flight.rating}</span>
                                        <span className="reviews">({flight.reviews})</span>
                                    </div>
                                </div>

                                <div className="flight-route">
                                    <div className="route-point">
                                        <h3>{flight.origin || searchRequest.origin}</h3>
                                        <p>{flight.departureTime}</p>
                                        <span className="terminal">Terminal {flight.terminal}</span>
                                    </div>
                                    <div className="route-line">
                                        <div className="route-duration">
                                            <span>{flight.duration}</span>
                                        </div>
                                        <div className="route-stops">
                                            {flight.stops === 0 ? (
                                                <span className="direct">Direct</span>
                                            ) : (
                                                <span>{flight.stops} stop{flight.stops > 1 ? 's' : ''}</span>
                                            )}
                                        </div>
                                        <div className="route-line-visual">
                                            <div className="line"></div>
                                            <div className="plane-icon-small">
                                                <FaPlane />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="route-point">
                                        <h3>{flight.destination || searchRequest.destination}</h3>
                                        <p>{flight.arrivalTime}</p>
                                        <span className="terminal">Terminal {flight.terminal}</span>
                                    </div>
                                </div>

                                <div className="flight-amenities">
                                    {flight.amenities?.map((amenity, idx) => (
                                        <span key={idx} className="amenity-tag">
                                            {amenity.icon} {amenity.label}
                                        </span>
                                    ))}
                                </div>

                                <div className="flight-card-footer">
                                    <div className="price-section">
                                        <span className="price-amount">
                                            {flight.currency || "₹"} {Number(flight.price).toLocaleString()}
                                        </span>
                                        <span className="price-label">per person</span>
                                    </div>
                                    <button
                                        className={`select-btn ${selectedFlight === (flight.id || flight.flightNumber) ? 'selected' : ''}`}
                                        onClick={() => handleSelectFlight(flight)}
                                        disabled={bookingState.isSubmitting}
                                    >
                                        {bookingState.isSubmitting && selectedFlight === (flight.id || flight.flightNumber) ? (
                                            <><FaSpinner className="spinner" /> Booking...</>
                                        ) : selectedFlight === (flight.id || flight.flightNumber) ? (
                                            <><FaCheckCircle /> Selected</>
                                        ) : (
                                            <>Select Flight</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && flights.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-icon">✈️</div>
                        <h3>No Flights Found</h3>
                        <p>Try adjusting your search criteria</p>
                        <button className="reset-search-btn" onClick={() => {
                            setSearchRequest({
                                ...searchRequest,
                                origin: "DEL",
                                destination: "BLR",
                                departureDate: new Date(Date.now() + 86400000).toISOString().split("T")[0]
                            });
                            handleSearchFlights();
                        }}>
                            Reset Search
                        </button>
                    </div>
                )}

                {/* Quick Tips */}
                <div className="tips-section">
                    <div className="tips-card">
                        <h3>
                            <FaInfoCircle className="tips-icon" />
                            Flight Tips
                        </h3>
                        <div className="tips-grid">
                            <div className="tip-item">
                                <span className="tip-emoji">💡</span>
                                <div>
                                    <strong>Book Early</strong>
                                    <p>Best prices are usually available 2-3 months in advance</p>
                                </div>
                            </div>
                            <div className="tip-item">
                                <span className="tip-emoji">🕐</span>
                                <div>
                                    <strong>Flexible Dates</strong>
                                    <p>Try different departure dates for better deals</p>
                                </div>
                            </div>
                            <div className="tip-item">
                                <span className="tip-emoji">🛫</span>
                                <div>
                                    <strong>Direct vs Stopover</strong>
                                    <p>Direct flights save time, stopovers save money</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="navigation-buttons">
                    <button
                        className="back-btn"
                        onClick={() => navigate(`/trip-members/${tripId}`)}
                    >
                        <FaArrowLeft /> Back
                    </button>
                    <button
                        className="next-btn"
                        onClick={() => {
                            const progress = readTripProgress(currentTripId);
                            if (!progress.selectedFlight && !progress.completedModules?.includes("flights")) {
                                alert("Please select a flight before continuing to hotels.");
                                return;
                            }
                            markTripModule(currentTripId, "flights");
                            navigate(`/hotels/${tripId}`);
                        }}
                    >
                        Next: Hotels <FaArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}