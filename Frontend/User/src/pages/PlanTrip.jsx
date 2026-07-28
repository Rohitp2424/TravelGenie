import "../styles/PlanTrip.css";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import {
    createTrip,
    getTripById,
    updateTrip
} from "../services/TripService";
import { getNextModuleRoute, markTripModule, updateTripProgress } from "../utils/tripProgress";
import { setActiveTrip } from "../utils/activeTrip";

// Icons
import {
    FaPlaneDeparture,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaWallet,
    FaGlobe,
    FaLock,
    FaUsers,
    FaEdit,
    FaArrowRight,
    FaCheckCircle,
    FaInfoCircle,
    FaPlane,
    FaHotel,
    FaSuitcase,
    FaCompass,
    FaCloudSun,
    FaUmbrella,
    FaTree,
    FaMountain,
    FaBeer,
    FaCamera
} from "react-icons/fa";

export default function PlanTrip() {
    const navigate = useNavigate();
    const { tripId } = useParams();
    const [isEditing, setIsEditing] = useState(false);

    const [tripData, setTripData] = useState({
        tripName: "",
        description: "",
        source: "",
        destination: "",
        startDate: "",
        endDate: "",
        budget: "",
        visibility: "PRIVATE"
    });

    const [tripTypes] = useState([
        { id: "adventure", icon: <FaMountain />, label: "Adventure", color: "#EF4444" },
        { id: "beach", icon: <FaUmbrella />, label: "Beach", color: "#3B82F6" },
        { id: "cultural", icon: <FaCompass />, label: "Cultural", color: "#8B5CF6" },
        { id: "nature", icon: <FaTree />, label: "Nature", color: "#10B981" },
        { id: "city", icon: <FaHotel />, label: "City", color: "#F59E0B" },
        { id: "luxury", icon: <FaSuitcase />, label: "Luxury", color: "#EC4899" }
    ]);

    const [selectedType, setSelectedType] = useState(null);

    useEffect(() => {
        if (tripId) {
            setIsEditing(true);
            fetchTrip();
        }
    }, [tripId]);

    const fetchTrip = async () => {
        try {
            const response = await getTripById(tripId);
            const trip = response.data;
            setTripData({
                tripName: trip.tripName,
                description: trip.description,
                source: trip.sourceCity,
                destination: trip.destinationCity,
                startDate: trip.startDate,
                endDate: trip.endDate,
                budget: trip.budget,
                visibility: trip.visibility
            });
        } catch (error) {
            console.log(error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTripData({
            ...tripData,
            [name]: value
        });
    };

    const handleSaveTrip = async () => {
        try {
            const request = {
                tripName: tripData.tripName,
                description: tripData.description,
                source: tripData.source,
                destination: tripData.destination,
                startDate: tripData.startDate,
                endDate: tripData.endDate,
                budget: Number(tripData.budget),
                visibility: tripData.visibility
            };

            let response;
            let currentTripId = tripId;

            if (tripId) {
                response = await updateTrip(tripId, request);
                setActiveTrip({
                    ...response.data,
                    tripId: currentTripId,
                    id: currentTripId
                });
            } else {
                response = await createTrip(request);
                currentTripId = response.data.tripId;
                setActiveTrip({
                    ...response.data,
                    tripId: response.data.tripId,
                    id: response.data.tripId
                });
            }

            if (!tripId) {
                updateTripProgress(currentTripId, { tripStatus: "Planning" });
            }
            markTripModule(currentTripId, "trip");

            if (tripId) {
                navigate(getNextModuleRoute(currentTripId));
            } else {
                navigate(`/trip-members/${currentTripId}`);
            }
        } catch (error) {
            console.log(error);
            alert("Unable to save trip.");
        }
    };

    return (
        <div className="plan-trip-page">
            {/* Background Decoration */}
            <div className="bg-decoration">
                <div className="bg-circle circle-1"></div>
                <div className="bg-circle circle-2"></div>
                <div className="bg-circle circle-3"></div>
                <div className="bg-pattern"></div>
            </div>

            <div className="plan-trip-container">
                {/* Progress Section */}
                <div className="progress-section">
                    <div className="progress-header">
                        <h3>{isEditing ? "Edit Your Trip" : "Plan Your Dream Trip"}</h3>
                        <p>{isEditing ? "Update your trip details" : "Let's create your perfect journey"}</p>
                    </div>
                    <ProgressBar currentStep={1} />
                </div>

                {/* Main Form */}
                <div className="trip-form-wrapper">
                    <div className="trip-form-container">
                        {/* Left Side - Form */}
                        <div className="form-main">
                            <div className="form-header">
                                <div className="form-title">
                                    <h2>
                                        {isEditing ? (
                                            <>
                                                <FaEdit className="title-icon" />
                                                Edit Trip
                                            </>
                                        ) : (
                                            <>
                                                <FaPlaneDeparture className="title-icon" />
                                                Plan Your Trip
                                            </>
                                        )}
                                    </h2>
                                    <p>Fill in the details below to get started</p>
                                </div>
                                <div className="form-step-indicator">
                                    <span className="step-number">1</span>
                                    <span className="step-text">of 6</span>
                                </div>
                            </div>

                            <div className="form-body">
                                {/* Trip Name */}
                                <div className="form-group floating-group">
                                    <label className="floating-label">
                                        <FaPlane className="input-icon" />
                                        Trip Name
                                    </label>
                                    <input
                                        type="text"
                                        name="tripName"
                                        placeholder="e.g., Summer Vacation in Bali"
                                        value={tripData.tripName}
                                        onChange={handleChange}
                                        className="form-input"
                                    />
                                    <div className="input-hint">
                                        <FaInfoCircle className="hint-icon" />
                                        Give your trip a memorable name
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="form-group floating-group">
                                    <label className="floating-label">
                                        <FaEdit className="input-icon" />
                                        Description
                                    </label>
                                    <textarea
                                        name="description"
                                        placeholder="Tell us about your dream trip..."
                                        value={tripData.description}
                                        onChange={handleChange}
                                        className="form-input textarea"
                                        rows="3"
                                    />
                                </div>

                                {/* Source & Destination */}
                                <div className="form-row">
                                    <div className="form-group floating-group">
                                        <label className="floating-label">
                                            <FaMapMarkerAlt className="input-icon" />
                                            Source
                                        </label>
                                        <input
                                            type="text"
                                            name="source"
                                            placeholder="Where are you starting?"
                                            value={tripData.source}
                                            onChange={handleChange}
                                            className="form-input"
                                        />
                                    </div>
                                    <div className="form-group floating-group">
                                        <label className="floating-label">
                                            <FaMapMarkerAlt className="input-icon" />
                                            Destination
                                        </label>
                                        <input
                                            type="text"
                                            name="destination"
                                            placeholder="Where are you going?"
                                            value={tripData.destination}
                                            onChange={handleChange}
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                {/* Dates & Budget */}
                                <div className="form-row">
                                    <div className="form-group floating-group">
                                        <label className="floating-label">
                                            <FaCalendarAlt className="input-icon" />
                                            Start Date
                                        </label>
                                        <input
                                            type="date"
                                            name="startDate"
                                            value={tripData.startDate}
                                            onChange={handleChange}
                                            className="form-input"
                                        />
                                    </div>
                                    <div className="form-group floating-group">
                                        <label className="floating-label">
                                            <FaCalendarAlt className="input-icon" />
                                            End Date
                                        </label>
                                        <input
                                            type="date"
                                            name="endDate"
                                            value={tripData.endDate}
                                            onChange={handleChange}
                                            className="form-input"
                                        />
                                    </div>
                                    <div className="form-group floating-group">
                                        <label className="floating-label">
                                            <FaWallet className="input-icon" />
                                            Budget (₹)
                                        </label>
                                        <input
                                            type="number"
                                            name="budget"
                                            placeholder="Enter budget"
                                            value={tripData.budget}
                                            onChange={handleChange}
                                            className="form-input"
                                        />
                                    </div>
                                </div>

                                {/* Trip Types */}
                                <div className="form-group">
                                    <label className="form-label">
                                        <FaGlobe className="input-icon" />
                                        Trip Type
                                    </label>
                                    <div className="trip-types-grid">
                                        {tripTypes.map((type) => (
                                            <button
                                                key={type.id}
                                                className={`trip-type-btn ${selectedType === type.id ? 'active' : ''}`}
                                                onClick={() => setSelectedType(type.id)}
                                                style={{
                                                    '--type-color': type.color
                                                }}
                                            >
                                                <span className="type-icon" style={{ color: type.color }}>
                                                    {type.icon}
                                                </span>
                                                <span className="type-label">{type.label}</span>
                                                {selectedType === type.id && (
                                                    <FaCheckCircle className="type-check" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Visibility */}
                                <div className="form-group visibility-group">
                                    <label className="form-label">Visibility</label>
                                    <div className="visibility-options">
                                        <label className={`visibility-option ${tripData.visibility === "PRIVATE" ? 'active' : ''}`}>
                                            <input
                                                type="radio"
                                                name="visibility"
                                                value="PRIVATE"
                                                checked={tripData.visibility === "PRIVATE"}
                                                onChange={handleChange}
                                            />
                                            <FaLock className="vis-icon" />
                                            <div className="vis-content">
                                                <span className="vis-title">Private</span>
                                                <span className="vis-desc">Only you and invited members can see this trip</span>
                                            </div>
                                        </label>
                                        <label className={`visibility-option ${tripData.visibility === "PUBLIC" ? 'active' : ''}`}>
                                            <input
                                                type="radio"
                                                name="visibility"
                                                value="PUBLIC"
                                                checked={tripData.visibility === "PUBLIC"}
                                                onChange={handleChange}
                                            />
                                            <FaGlobe className="vis-icon" />
                                            <div className="vis-content">
                                                <span className="vis-title">Public</span>
                                                <span className="vis-desc">Anyone can discover and view this trip</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* Form Footer */}
                            <div className="form-footer">
                                <div className="form-summary">
                                    {tripData.tripName && (
                                        <div className="summary-item">
                                            <span className="summary-label">Trip:</span>
                                            <span className="summary-value">{tripData.tripName}</span>
                                        </div>
                                    )}
                                    {tripData.destination && (
                                        <div className="summary-item">
                                            <span className="summary-label">Destination:</span>
                                            <span className="summary-value">{tripData.destination}</span>
                                        </div>
                                    )}
                                    {tripData.startDate && (
                                        <div className="summary-item">
                                            <span className="summary-label">From:</span>
                                            <span className="summary-value">
                                                {new Date(tripData.startDate).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <button
                                    className="next-btn"
                                    onClick={handleSaveTrip}
                                >
                                    {isEditing ? (
                                        <>
                                            Update & Continue
                                            <FaArrowRight className="btn-icon" />
                                        </>
                                    ) : (
                                        <>
                                            Next: Add Members
                                            <FaArrowRight className="btn-icon" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Right Side - Preview/Sidebar */}
                        <div className="form-sidebar">
                            <div className="sidebar-card preview-card">
                                <h3>
                                    <FaCamera className="card-icon" />
                                    Trip Preview
                                </h3>
                                <div className="preview-content">
                                    <div className="preview-image">
                                        <img 
                                            src={tripData.destination 
                                                ? `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=250&fit=crop` 
                                                : "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=250&fit=crop"
                                            } 
                                            alt="Destination preview"
                                        />
                                        <div className="preview-overlay">
                                            <span className="preview-badge">Coming Soon</span>
                                        </div>
                                    </div>
                                    <div className="preview-details">
                                        <h4>{tripData.tripName || "Untitled Trip"}</h4>
                                        <p className="preview-location">
                                            <FaMapMarkerAlt />
                                            {tripData.destination || "Choose a destination"}
                                        </p>
                                        <div className="preview-stats">
                                            <div className="stat">
                                                <span className="stat-value">
                                                    {tripData.startDate ? new Date(tripData.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : "TBD"}
                                                </span>
                                                <span className="stat-label">Start</span>
                                            </div>
                                            <div className="stat">
                                                <span className="stat-value">
                                                    {tripData.endDate ? new Date(tripData.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : "TBD"}
                                                </span>
                                                <span className="stat-label">End</span>
                                            </div>
                                            <div className="stat">
                                                <span className="stat-value">
                                                    {tripData.budget ? `₹${Number(tripData.budget).toLocaleString()}` : "TBD"}
                                                </span>
                                                <span className="stat-label">Budget</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="sidebar-card tips-card">
                                <h3>
                                    <FaCloudSun className="card-icon" />
                                    Pro Tips
                                </h3>
                                <ul className="tips-list">
                                    <li>
                                        <span className="tip-icon">💡</span>
                                        Choose a meaningful trip name to remember your journey
                                    </li>
                                    <li>
                                        <span className="tip-icon">📅</span>
                                        Plan your dates keeping weather and seasons in mind
                                    </li>
                                    <li>
                                        <span className="tip-icon">💰</span>
                                        Set a realistic budget to avoid overspending
                                    </li>
                                    <li>
                                        <span className="tip-icon">👥</span>
                                        Add travel companions to make memories together
                                    </li>
                                </ul>
                            </div>

                            <div className="sidebar-card stats-card">
                                <h3>Quick Stats</h3>
                                <div className="stats-grid">
                                    <div className="stat-item">
                                        <span className="stat-number">1</span>
                                        <span className="stat-label">Trip</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-number">0</span>
                                        <span className="stat-label">Members</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-number">0</span>
                                        <span className="stat-label">Days</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}