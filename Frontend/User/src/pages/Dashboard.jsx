import "../styles/Dashboard.css";
import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TripMap from "../components/TripMap";
import Notifications from "../pages/Notifications"; // ADD THIS

// Services
import { getProfile } from "../services/UserService";
import { getTripBookings } from "../services/BookingService";
import { getAllTrips, getTripById } from "../services/TripService";
import { getActiveTrip, setActiveTrip } from "../utils/activeTrip";
import { getWeather } from "../services/WeatherService";
import { getGeoCode } from "../services/GeocodeService";
import { searchTrips } from "../services/SearchService";
import { getNotifications, getNotificationSummary } from "../services/NotificationService";
import { getTripExpenses } from "../services/ExpenseService";
import { getBudgetByTripId } from "../services/BudgetService";
import { getAllItineraries } from "../services/ItineraryService";

export default function Dashboard() {
  const navigate = useNavigate();

  // ============================================
  // State Declarations
  // ============================================

  const [user, setUser] = useState({});
  const [trips, setTrips] = useState([]);
  const [upcomingTrip, setUpcomingTrip] = useState(null);
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [geoLocation, setGeoLocation] = useState(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const handleSearch = async (keyword) => {
    setSearchKeyword(keyword);
    if (!keyword.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }
    try {
      setSearchLoading(true);
      const response = await searchTrips(keyword);
      console.log("Search Response:", response.data);
      setSearchResults(response.data.trips || []);
      setShowSearchResults(true);
    } catch (error) {
      console.error("Search Error:", error);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchKeyword);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchKeyword]);

  const [dashboardStats, setDashboardStats] = useState({
    totalTrips: 0,
    totalBookings: 0,
    totalBudget: 0,
    countriesVisited: 0,
  });

  const [notifications, setNotifications] = useState([]);
  const [notificationSummary, setNotificationSummary] = useState({
    totalNotifications: 0,
    unreadNotifications: 0
  });
  const [notificationLoading, setNotificationLoading] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [recentBookings, setRecentBookings] = useState([]);
  const [budgetSummary, setBudgetSummary] = useState({
    budget: 0,
    spent: 0,
    remaining: 0,
  });

  const [currency, setCurrency] = useState(null);

  const [offers, setOffers] = useState([
    {
      id: 1,
      title: "20% OFF Flights",
      description: "Applicable on domestic & international flights.",
      code: "FLY20",
      icon: "✈️",
      claimed: false,
      gradient: "flight-offer"
    },
  ]);

  const claimOffer = (id) => {
    setOffers(prev =>
      prev.map(offer =>
        offer.id === id ? { ...offer, claimed: true } : offer
      )
    );
  };

  const [budgetData, setBudgetData] = useState({
    totalBudget: 0,
    totalSpent: 0,
    remaining: 0,
    percentage: 0
  });

  const loadBudgetWidget = async (tripId) => {
    try {
      const budgetResponse = await getBudgetByTripId(tripId);
      const budget = budgetResponse?.data || {};
      const totalBudget = Number(budget.amount || budget.budget || 0);

      const expenseResponse = await getTripExpenses(tripId);
      const expenses = expenseResponse?.data?.expenses || expenseResponse?.data || [];
      
      const totalSpent = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
      
      const remaining = totalBudget - totalSpent;
      const percentage = totalBudget > 0 ? Math.min(100, Math.round((totalSpent / totalBudget) * 100)) : 0;

      setBudgetData({
        totalBudget,
        totalSpent,
        remaining,
        percentage
      });

      setDashboardStats(prev => ({
        ...prev,
        totalBudget: totalBudget
      }));

      setBudgetSummary({
        budget: totalBudget,
        spent: totalSpent,
        remaining: remaining
      });

    } catch (error) {
      console.log("Error loading budget widget:", error);
      setBudgetData({
        totalBudget: 0,
        totalSpent: 0,
        remaining: 0,
        percentage: 0
      });
    }
  };

  // ============================================
  // Load Dashboard on Mount
  // ============================================

  useEffect(() => {
    loadDashboard();

    const refreshDashboard = () => loadDashboard();
    window.addEventListener("booking:updated", refreshDashboard);
    return () => window.removeEventListener("booking:updated", refreshDashboard);
  }, []);

  const handleTripClick = (trip) => {
    console.log("Selected Trip:", trip);
    setActiveTrip(trip);
    setShowSearchResults(false);
    setSearchKeyword("");
    navigate(`/trip/${trip.tripId}`);
  };

  // ============================================
  // Main Dashboard Load Function
  // ============================================

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const profileResponse = await getProfile();
      setUser(profileResponse?.data || {});

      const tripResponse = await getAllTrips();
      console.log("Trip Response:", tripResponse);
      const tripList = tripResponse?.data?.trips || tripResponse?.data || [];
      setTrips(tripList);

      const today = new Date();
      const firstTrip = tripList.find(trip => new Date(trip.startDate) >= today) || null;
      setUpcomingTrip(firstTrip);

      setDashboardStats((prev) => ({
        ...prev,
        totalTrips: tripList.length,
      }));

      if (firstTrip?.destinationCity) {
        await Promise.all([
          loadWeather(firstTrip.destinationCity),
          loadGeoLocation(firstTrip.destinationCity),
        ]);
      }
      await loadNotifications();

      const activeTrip = getActiveTrip();
      const currentTripId = activeTrip?.tripId ?? activeTrip?.id;

      if (currentTripId) {
        const bookingResponse = await getTripBookings(currentTripId);
        const bookings = bookingResponse?.data?.bookings || bookingResponse?.data || [];
        setRecentBookings(bookings.slice(0, 4));

        setDashboardStats((prev) => ({
          ...prev,
          totalBookings: bookings.length,
        }));

        await loadBudgetWidget(currentTripId);
      } else if (firstTrip) {
        await loadBudgetWidget(firstTrip.tripId || firstTrip.id);
      }

      setLoading(false);
    } catch (error) {
      console.error("Dashboard load error:", error);
      setLoading(false);
    }
  };

  // ============================================
  // Weather Loader
  // ============================================

  const loadWeather = async (city) => {
    if (!city) return;
    try {
      setWeatherLoading(true);
      const response = await getWeather(city);
      setWeather(response?.data || null);
    } catch (error) {
      console.error("Weather API error:", error);
      setWeather(null);
    } finally {
      setWeatherLoading(false);
    }
  };

  // ============================================
  // Geocode Loader
  // ============================================

  const loadGeoLocation = async (city) => {
    if (!city) return;
    try {
      setGeoLoading(true);
      console.log("Geocoding city:", city);
      const response = await getGeoCode(city);
      console.log("Geocode Response:", response);
      const data = response.data;
      setGeoLocation({
        latitude: data.latitude || data.lat,
        longitude: data.longitude || data.lon,
        city: data.city || city
      });
    } catch (error) {
      console.error("Geocode API error:", error);
      setGeoLocation(null);
    } finally {
      setGeoLoading(false);
    }
  };

  const loadNotifications = async () => {
    try {
      setNotificationLoading(true);
      const [notificationResponse, summaryResponse] = await Promise.all([
        getNotifications(),
        getNotificationSummary()
      ]);

      console.log("Notifications:", notificationResponse.data);
      console.log("Notification Summary:", summaryResponse.data);

      setNotifications(notificationResponse.data || []);
      setNotificationSummary(summaryResponse.data || {
        totalNotifications: 0,
        unreadNotifications: 0
      });
    } catch (error) {
      console.error("Notification Error:", error);
    } finally {
      setNotificationLoading(false);
    }
  };

  // ============================================
  // Helper Functions
  // ============================================

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getCountdown = (startDate) => {
    if (!startDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tripDate = new Date(startDate);
    tripDate.setHours(0, 0, 0, 0);
    const difference = tripDate - today;
    const days = Math.ceil(difference / (1000 * 60 * 60 * 24));
    return days;
  };

  const daysRemaining = upcomingTrip ? getCountdown(upcomingTrip.startDate) : null;

  const getStatusColor = (status) => {
    const statusMap = {
      "PLANNED": "status-planned",
      "ONGOING": "status-ongoing",
      "COMPLETED": "status-completed",
      "CANCELLED": "status-cancelled",
    };
    return statusMap[status] || "status-planned";
  };

  const getWeatherIcon = (condition) => {
    const iconMap = {
      "Clear": "☀️",
      "Sunny": "☀️",
      "Partly Cloudy": "⛅",
      "Cloudy": "☁️",
      "Rain": "🌧️",
      "Rainy": "🌧️",
      "Thunderstorm": "⛈️",
      "Snow": "❄️",
      "Fog": "🌫️",
      "Windy": "💨",
    };
    return iconMap[condition] || "🌤️";
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case "TRIP_REMINDER": return "✈️";
      case "BOOKING": return "🏨";
      case "PAYMENT": return "💳";
      case "PROFILE": return "👤";
      case "OFFER": return "🎁";
      case "SYSTEM": return "🔔";
      default: return "📢";
    }
  };

  const formatNotificationTime = (createdAt) => {
    if (!createdAt) return "";
    const now = new Date();
    const created = new Date(createdAt);
    const diff = now - created;
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hr ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return created.toLocaleDateString();
  };

  // ============================================
  // Render Functions
  // ============================================

  const renderUpcomingTrip = () => {
    if (loading) {
      return (
        <div className="trip-loading">
          <div className="loading-spinner"></div>
          <p>Loading trip...</p>
        </div>
      );
    }

    if (!upcomingTrip) {
      return (
        <div className="empty-trip">
          <div className="empty-trip-icon">✈️</div>
          <h2>No Upcoming Trips</h2>
          <p>Plan your next adventure to see it here.</p>
          <button
            className="btn-primary"
            onClick={() => navigate("/plan-trip")}
          >
            Plan New Trip
          </button>
        </div>
      );
    }

    return (
      <div className="trip-card">
        <div className="trip-left">
          <div className="trip-image-wrapper">
            <img
              src={
                upcomingTrip.image ||
                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop"
              }
              alt={upcomingTrip.destinationCity}
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&fit=crop";
              }}
            />
            <span className={`trip-status ${getStatusColor(upcomingTrip.status)}`}>
              {upcomingTrip.status?.toLowerCase() || "planned"}
            </span>
          </div>
          <div className="trip-info">
            <h2>{upcomingTrip.tripName || "Untitled Trip"}</h2>
            <div className="trip-detail">
              <span className="detail-icon">📍</span>
              <span>{upcomingTrip.destinationCity || "Unknown Destination"}</span>
            </div>
            <div className="trip-detail">
              <span className="detail-icon">📅</span>
              <span>
                {formatDate(upcomingTrip.startDate)} - {formatDate(upcomingTrip.endDate)}
              </span>
            </div>
            <button
              className="btn-primary view-trip-btn"
              onClick={() => {
                setActiveTrip(upcomingTrip);
                navigate(`/trip/${upcomingTrip.tripId}`);
              }}
            >
              View Trip →
            </button>
          </div>
        </div>

        <div className="trip-right">
          {geoLoading ? (
            <div className="map-loading">
              <div className="loading-spinner"></div>
              <p>Loading map...</p>
            </div>
          ) : !geoLocation ? (
            <div className="map-unavailable">
              <span className="map-icon">🗺️</span>
              <p>Map unavailable</p>
            </div>
          ) : (
            <>
              <div className="map-container">
                <TripMap
                  latitude={geoLocation.latitude}
                  longitude={geoLocation.longitude}
                  city={geoLocation.city}
                />
              </div>
              <div className="map-footer">
                <a
                  href={`https://www.google.com/maps?q=${geoLocation.latitude},${geoLocation.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-google-maps"
                >
                  📍 Open in Google Maps
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  const renderWeatherWidget = () => {
    if (weatherLoading) {
      return (
        <div className="weather-loading-state">
          <div className="loading-spinner-small"></div>
          <p>Loading weather...</p>
        </div>
      );
    }

    if (!weather) {
      return (
        <div className="weather-unavailable-state">
          <span>🌤️</span>
          <p>Weather unavailable</p>
        </div>
      );
    }

    return (
      <div className="weather-content">
        <div className="weather-header">
          <h4>{weather.city}</h4>
          <span className="weather-emoji">{getWeatherIcon(weather.condition)}</span>
        </div>
        <div className="weather-temp">
          <span className="temp-value">{weather.temperature}°</span>
          <span className="temp-unit">C</span>
        </div>
        <div className="weather-condition">
          <strong>{weather.condition}</strong>
          <span>{weather.description}</span>
        </div>
        <div className="weather-details">
          <div className="weather-detail-item">
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">{weather.feelsLike}°C</span>
          </div>
          <div className="weather-detail-item">
            <span className="detail-label">💧 Humidity</span>
            <span className="detail-value">{weather.humidity}%</span>
          </div>
          <div className="weather-detail-item">
            <span className="detail-label">🌬️ Wind</span>
            <span className="detail-value">{weather.windSpeed} km/h</span>
          </div>
          <div className="weather-detail-item">
            <span className="detail-label">👁️ Visibility</span>
            <span className="detail-value">{weather.visibility} m</span>
          </div>
        </div>
      </div>
    );
  };

  const renderRecentBookings = () => {
    if (recentBookings.length === 0) {
      return (
        <div className="empty-bookings">
          <p>No bookings available.</p>
        </div>
      );
    }

    return recentBookings.map((booking) => (
      <div className="booking-item" key={booking.bookingId || Math.random()}>
        <div className="booking-info">
          <strong>{booking.title || "Untitled Booking"}</strong>
          <p>{booking.providerName || "Unknown Provider"}</p>
        </div>
        <span className="booking-status">Confirmed</span>
      </div>
    ));
  };

  // ============================================
  // Main Render
  // ============================================

  return (
    <div className="dashboard-page">
      <Sidebar />

      <div className="dashboard-content">
        {/* Header */}
        <div className="top-bar">
          <div>
            <h1>Welcome back, {user?.fullName || user?.name || "Traveler"} 👋</h1>
            <p>Manage your trips, bookings and travel plans.</p>
          </div>
          <div className="profile">
            <div
              className="notification-wrapper"
              onClick={() => setShowNotifications(prev => !prev)}
            >
              <span className="notification-icon">🔔</span>
              {notificationSummary.unreadNotifications > 0 && (
                <span className="notification-badge">
                  {notificationSummary.unreadNotifications}
                </span>
              )}
            </div>
            {/* REPLACED: Using Notifications component instead of inline dropdown */}
            {showNotifications && (
              <Notifications 
                isOpen={showNotifications} 
                onClose={() => setShowNotifications(false)} 
              />
            )}
            <img
              src={user?.profilePicture || "https://i.pravatar.cc/50"}
              alt="Profile"
              className="profile-avatar"
            />
          </div>
        </div>

        {/* Search */}
        <div className="dashboard-search-box">
          <input
            type="text"
            placeholder="Search trips, destinations..."
            className="search-input"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <button className="search-btn">🔍</button>
        </div>
        {showSearchResults && (
          <div className="search-results">
            {searchLoading ? (
              <p>Searching...</p>
            ) : searchResults.length === 0 ? (
              <p>No trips found.</p>
            ) : (
              searchResults.map((trip) => (
                <div
                  key={trip.tripId}
                  className="search-item"
                  onClick={() => handleTripClick(trip)}
                >
                  <h4>{trip.tripName}</h4>
                  <p>📍 {trip.destinationCity}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Quick Stats */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <h4>Total Trips</h4>
            <h2>{dashboardStats.totalTrips}</h2>
          </div>
          <div className="stat-card">
            <h4>Total Bookings</h4>
            <h2>{dashboardStats.totalBookings}</h2>
          </div>
          <div className="stat-card">
            <h4>Budget Used</h4>
            <h2>₹{budgetData.totalSpent.toLocaleString()}</h2>
            <small>of ₹{budgetData.totalBudget.toLocaleString()}</small>
          </div>
          <div className="stat-card">
            <h4>Countries</h4>
            <h2>2</h2>
          </div>
        </div>

        {/* Upcoming Trip */}
        <h2 className="section-title">Upcoming Trip</h2>
        {renderUpcomingTrip()}

        {/* Recent Bookings */}
        <h2 className="section-title">Recent Bookings</h2>
        <div className="dashboard-widget bookings-widget">
          {renderRecentBookings()}
        </div>

        {/* Bottom Widgets */}
        <div className="dashboard-bottom-grid">
          

          {/* Offers Widget */}
          <div className="dashboard-widget offers-widget">
            <h3>🎁 Exclusive Offers</h3>
            <div className="offers-container">
              {offers.map((offer) => (
                <div
                  className={`offer-card ${offer.gradient}`}
                  key={offer.id}
                >
                  <div className="offer-header">
                    <span className="offer-icon">{offer.icon}</span>
                    <h4>{offer.title}</h4>
                  </div>
                  <p>{offer.description}</p>
                  <div className="coupon-box">
                    <span>Coupon</span>
                    <strong>{offer.code}</strong>
                  </div>
                  <button
                    className={offer.claimed ? "claimed-btn" : "claim-btn"}
                    disabled={offer.claimed}
                    onClick={() => claimOffer(offer.id)}
                  >
                    {offer.claimed ? "✅ Claimed" : "🎁 Claim Offer"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Weather Widget */}
          <div className="dashboard-widget weather-widget">
            <h3>🌤 Current Weather</h3>
            {renderWeatherWidget()}
          </div>

          {/* Countdown Widget */}
          <div className="dashboard-widget countdown-widget">
            <h3>⏳ Travel Countdown</h3>
            {!upcomingTrip ? (
              <div className="countdown-empty">
                <h2>No Upcoming Trip</h2>
                <p>Start planning your next adventure.</p>
              </div>
            ) : (
              <>
                <h2>{upcomingTrip.tripName}</h2>
                <p className="countdown-city">
                  📍 {upcomingTrip.destinationCity}
                </p>
                <div className="countdown-circle">
                  <span>{daysRemaining > 0 ? daysRemaining : 0}</span>
                  <small>Days</small>
                </div>
                <p className="trip-date">
                  {formatDate(upcomingTrip.startDate)}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}