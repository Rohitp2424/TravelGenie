import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    FaHotel,
    FaStar,
    FaMapMarkerAlt,
    FaPhone,
    FaGlobe,
    FaSearch,
    FaWifi,
    FaSwimmingPool,
    FaParking,
    FaDumbbell,
    FaUtensils,
    FaSpa,
    FaConciergeBell,
    FaCheckCircle,
    FaArrowLeft,
    FaArrowRight,
    FaSpinner,
    FaInfoCircle,
    FaBed,
    FaBath,
    FaUser,
    FaCalendarAlt,
    FaClock,
    FaHeart,
    FaShare,
    FaMapPin,
    FaBuilding,
    FaCrown
} from "react-icons/fa";

import "../styles/Hotels.css";
import ProgressBar from "../components/ProgressBar";

import { searchHotels } from "../services/HotelService";
import { createBooking } from "../services/BookingService";

import {
    markTripModule,
    readTripProgress,
    updateTripProgress
} from "../utils/tripProgress";
import { getActiveTrip } from "../utils/activeTrip";

export default function Hotels() {
    const navigate = useNavigate();
    const { tripId } = useParams();
    const activeTrip = getActiveTrip();
    const currentTripId = tripId || activeTrip?.tripId || activeTrip?.id;

    const [searchData, setSearchData] = useState({
        city: "",
        radius: 100,
        checkIn: "",
        checkOut: "",
        guests: 2,
        rooms: 1
    });

    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedHotel, setSelectedHotel] = useState(null);
    const [bookingState, setBookingState] = useState({ 
        isSubmitting: false, 
        successMessage: "", 
        errorMessage: "" 
    });
    const [showFilters, setShowFilters] = useState(false);
    const [sortBy, setSortBy] = useState("rating");

    useEffect(() => {
        const defaultSearch = {
            city: "Bangalore",
            radius: 100,
            checkIn: new Date(Date.now() + 86400000).toISOString().split("T")[0],
            checkOut: new Date(Date.now() + 172800000).toISOString().split("T")[0],
            guests: 2,
            rooms: 1
        };
        setSearchData((prev) => ({ ...prev, ...defaultSearch }));
        searchHotelsRequest(defaultSearch);
    }, []);

    const searchHotelsRequest = async (request) => {
        try {
            setLoading(true);
            setSelectedHotel(null);
            const response = await searchHotels({
                city: request.city,
                radius: Number(request.radius)
            });
            // Enhance hotel data with amenities and details
            const enhancedHotels = (response.data || []).map(hotel => ({
                ...hotel,
                amenities: getRandomAmenities(),
                rating: (3.5 + Math.random() * 1.5).toFixed(1),
                reviews: Math.floor(Math.random() * 500) + 50,
                distance: (Math.random() * 5 + 0.5).toFixed(1),
                pricePerNight: hotel.price || Math.floor(Math.random() * 8000) + 2000,
                totalPrice: (hotel.price || Math.floor(Math.random() * 8000) + 2000) * 3,
                featured: Math.random() > 0.7,
                discount: Math.random() > 0.6 ? Math.floor(Math.random() * 30) + 10 : 0
            }));
            setHotels(enhancedHotels);
        } catch (error) {
            console.log(error);
            alert("Unable to fetch hotels.");
        } finally {
            setLoading(false);
        }
    };

    const getRandomAmenities = () => {
        const allAmenities = [
            { icon: <FaWifi />, label: "Free Wi-Fi" },
            { icon: <FaSwimmingPool />, label: "Pool" },
            { icon: <FaParking />, label: "Parking" },
            { icon: <FaDumbbell />, label: "Gym" },
            { icon: <FaUtensils />, label: "Restaurant" },
            { icon: <FaSpa />, label: "Spa" },
            { icon: <FaConciergeBell />, label: "24/7 Service" }
        ];
        const count = Math.floor(Math.random() * 4) + 2;
        const shuffled = allAmenities.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setSearchData({
            ...searchData,
            [name]: value
        });
    };

    const handleSearchHotels = async () => {
        if (!searchData.city.trim()) {
            alert("Please enter a city.");
            return;
        }
        await searchHotelsRequest(searchData);
    };

    const handleSelectHotel = async (hotel) => {
        try {
            if (!currentTripId) {
                setBookingState({ 
                    isSubmitting: false, 
                    successMessage: "", 
                    errorMessage: "Select a trip before booking a hotel." 
                });
                return;
            }

            setSelectedHotel(hotel.id || hotel.hotelId);
            setBookingState({ isSubmitting: true, successMessage: "", errorMessage: "" });

            const payload = {
                tripId: Number(currentTripId),
                bookingType: "HOTEL",
                title: hotel.hotelName || "Hotel Booking",
                providerName: hotel.website || "Hotel Partner",
                bookingReference: `HT-${Date.now()}`,
                bookingDate: new Date().toISOString(),
                startDate: searchData.checkIn || new Date().toISOString(),
                endDate: searchData.checkOut || new Date().toISOString(),
                amount: Number(hotel.totalPrice || hotel.price || 0),
                currency: hotel.currency || "INR",
                status: "CONFIRMED",
                notes: `${hotel.address || searchData.city} · ${hotel.phone || "Contact available"}`
            };

            await createBooking(payload);

            updateTripProgress(currentTripId, {
                selectedHotel: hotel,
                tripStatus: "In Progress"
            });

            localStorage.setItem("selectedHotel", JSON.stringify(hotel));
            markTripModule(currentTripId, "hotels");

            setTimeout(() => {
                navigate("/my-bookings", {
                    replace: true,
                    state: { successMessage: "Hotel booking created successfully." }
                });
            }, 500);
        } catch (error) {
            console.error("Hotel booking error:", error);
            const backendMessage = error?.response?.data?.message || "Unable to save booking. Please try again.";
            setBookingState({ 
                isSubmitting: false, 
                successMessage: "", 
                errorMessage: backendMessage 
            });
            setSelectedHotel(null);
        }
    };

    const getSortedHotels = () => {
        const sorted = [...hotels];
        if (sortBy === "rating") {
            sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        } else if (sortBy === "price") {
            sorted.sort((a, b) => (a.totalPrice || 0) - (b.totalPrice || 0));
        } else if (sortBy === "distance") {
            sorted.sort((a, b) => (a.distance || 0) - (b.distance || 0));
        }
        return sorted;
    };

    // Navigation handler for Next button
    const handleNextToBudget = () => {
        const progress = readTripProgress(currentTripId);
        
        // Check if a hotel has been selected
        if (!progress.selectedHotel && !progress.completedModules?.includes("hotels")) {
            alert("Please select a hotel before continuing.");
            return;
        }
        
        // Mark hotels module as completed
        markTripModule(currentTripId, "hotels");
        
        // Navigate to budget page with the tripId
        navigate(`/budget/${currentTripId}`);
    };

    return (
        <div className="hotels-page">
            {/* Background Decoration */}
            <div className="hotels-bg-decoration">
                <div className="bg-shape shape-1"></div>
                <div className="bg-shape shape-2"></div>
                <div className="bg-shape shape-3"></div>
            </div>

            <div className="hotels-container-main">
                {/* Progress Section */}
                <div className="progress-section">
                    <div className="progress-header">
                        <div className="progress-title">
                            <h3>
                                <FaHotel className="section-icon" />
                                Find Your Perfect Stay
                            </h3>
                            <p>Search and book the best hotels for your trip</p>
                        </div>
                        <div className="progress-step">Step 4 of 6</div>
                    </div>
                    <ProgressBar currentStep={4} />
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

                {/* Search Section */}
                <div className="search-section">
                    <div className="search-card">
                        <div className="search-header">
                            <h3>
                                <FaSearch className="search-icon" />
                                Search Hotels
                            </h3>
                            <span className="search-subtitle">Find the best deals</span>
                        </div>
                        <div className="search-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>
                                        <FaMapPin className="input-icon" />
                                        Destination
                                    </label>
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="City or Area"
                                        value={searchData.city}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>
                                        <FaCalendarAlt className="input-icon" />
                                        Check-in
                                    </label>
                                    <input
                                        type="date"
                                        name="checkIn"
                                        value={searchData.checkIn}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>
                                        <FaCalendarAlt className="input-icon" />
                                        Check-out
                                    </label>
                                    <input
                                        type="date"
                                        name="checkOut"
                                        value={searchData.checkOut}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>
                                        <FaUser className="input-icon" />
                                        Guests
                                    </label>
                                    <input
                                        type="number"
                                        name="guests"
                                        min="1"
                                        max="10"
                                        value={searchData.guests}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>
                                        <FaBed className="input-icon" />
                                        Rooms
                                    </label>
                                    <input
                                        type="number"
                                        name="rooms"
                                        min="1"
                                        max="5"
                                        value={searchData.rooms}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>
                                        <FaMapPin className="input-icon" />
                                        Radius (KM)
                                    </label>
                                    <input
                                        type="number"
                                        name="radius"
                                        value={searchData.radius}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div className="form-actions">
                                <button 
                                    className="search-btn"
                                    onClick={handleSearchHotels}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <><FaSpinner className="spinner" /> Searching...</>
                                    ) : (
                                        <><FaSearch /> Search Hotels</>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Header */}
                {!loading && hotels.length > 0 && (
                    <div className="results-header">
                        <div className="results-info">
                            <h3>{hotels.length} Hotels Found</h3>
                            <span>Showing the best options for your stay</span>
                        </div>
                        <div className="results-controls">
                            <div className="sort-control">
                                <label>Sort by:</label>
                                <select 
                                    value={sortBy} 
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="rating">Rating</option>
                                    <option value="price">Price</option>
                                    <option value="distance">Distance</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className="loading-state">
                        <div className="loading-spinner"></div>
                        <p>Searching for the best hotels...</p>
                    </div>
                )}

                {/* Hotels Grid */}
                {!loading && (
                    <div className="hotels-grid">
                        {getSortedHotels().map((hotel, index) => (
                            <div 
                                className={`hotel-card ${selectedHotel === (hotel.id || hotel.hotelId) ? 'selected' : ''} ${hotel.featured ? 'featured' : ''}`}
                                key={index}
                            >
                                {hotel.featured && (
                                    <div className="featured-badge">
                                        <FaCrown /> Featured
                                    </div>
                                )}
                                {hotel.discount > 0 && (
                                    <div className="discount-badge">
                                        {hotel.discount}% OFF
                                    </div>
                                )}
                                
                                <div className="hotel-card-header">
                                    <div className="hotel-info">
                                        <div className="hotel-icon-wrapper">
                                            <FaHotel className="hotel-icon" />
                                        </div>
                                        <div>
                                            <h4>{hotel.hotelName || "Hotel"}</h4>
                                            <div className="hotel-location">
                                                <FaMapMarkerAlt />
                                                <span>{hotel.address || searchData.city}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="hotel-rating-badge">
                                        <FaStar className="star" />
                                        <span>{hotel.rating}</span>
                                        <span className="reviews">({hotel.reviews})</span>
                                    </div>
                                </div>

                                <div className="hotel-stats">
                                    <div className="stat-item">
                                        <span className="stat-value">{hotel.distance} km</span>
                                        <span className="stat-label">From City Center</span>
                                    </div>
                                    <div className="stat-divider"></div>
                                    <div className="stat-item">
                                        <span className="stat-value">⭐ {hotel.stars}</span>
                                        <span className="stat-label">Stars</span>
                                    </div>
                                    <div className="stat-divider"></div>
                                    <div className="stat-item">
                                        <span className="stat-value">{hotel.rooms || 1}</span>
                                        <span className="stat-label">Rooms Available</span>
                                    </div>
                                </div>

                                <div className="hotel-amenities">
                                    {hotel.amenities?.map((amenity, idx) => (
                                        <span key={idx} className="amenity-tag">
                                            {amenity.icon} {amenity.label}
                                        </span>
                                    ))}
                                </div>

                                <div className="hotel-contact">
                                    {hotel.phone && (
                                        <span className="contact-item">
                                            <FaPhone /> {hotel.phone}
                                        </span>
                                    )}
                                    {hotel.website && (
                                        <a 
                                            href={hotel.website} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="contact-item"
                                        >
                                            <FaGlobe /> Visit Website
                                        </a>
                                    )}
                                </div>

                                <div className="hotel-card-footer">
                                    <div className="price-section">
                                        <span className="price-amount">
                                            ₹{hotel.totalPrice?.toLocaleString() || hotel.price?.toLocaleString() || "0"}
                                        </span>
                                        <span className="price-label">
                                            {hotel.pricePerNight ? `₹${hotel.pricePerNight.toLocaleString()} / night` : 'Total'}
                                        </span>
                                    </div>
                                    <button
                                        className={`select-btn ${selectedHotel === (hotel.id || hotel.hotelId) ? 'selected' : ''}`}
                                        onClick={() => handleSelectHotel(hotel)}
                                        disabled={bookingState.isSubmitting}
                                    >
                                        {bookingState.isSubmitting && selectedHotel === (hotel.id || hotel.hotelId) ? (
                                            <><FaSpinner className="spinner" /> Booking...</>
                                        ) : selectedHotel === (hotel.id || hotel.hotelId) ? (
                                            <><FaCheckCircle /> Selected</>
                                        ) : (
                                            <>Book Now</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty State */}
                {!loading && hotels.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-icon">🏨</div>
                        <h3>No Hotels Found</h3>
                        <p>Try adjusting your search criteria or location</p>
                        <button className="reset-search-btn" onClick={() => {
                            setSearchData({
                                ...searchData,
                                city: "Bangalore"
                            });
                            handleSearchHotels();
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
                            Hotel Booking Tips
                        </h3>
                        <div className="tips-grid">
                            <div className="tip-item">
                                <span className="tip-emoji">💡</span>
                                <div>
                                    <strong>Book Early</strong>
                                    <p>Best prices and availability are usually 2-3 months in advance</p>
                                </div>
                            </div>
                            <div className="tip-item">
                                <span className="tip-emoji">📍</span>
                                <div>
                                    <strong>Location Matters</strong>
                                    <p>Check proximity to attractions and public transport</p>
                                </div>
                            </div>
                            <div className="tip-item">
                                <span className="tip-emoji">📝</span>
                                <div>
                                    <strong>Read Reviews</strong>
                                    <p>Recent guest reviews can reveal important details</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="navigation-buttons">
                    <button
                        className="back-btn"
                        onClick={() => navigate(`/flights/${tripId}`)}
                        aria-label="Go back to flights page"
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