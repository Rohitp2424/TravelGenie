import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

import ProgressBar from "../components/ProgressBar";
import SummaryCards from "../components/SummaryCards";
import ItineraryForm from "../components/ItineraryForm";
import ActivityList from "../components/ActivityList";

import "../styles/Itinerary.css";

import {
    createItinerary,
    getAllItineraries,
    updateItinerary,
    deleteItinerary
} from "../services/ItineraryService";
import { markTripModule, updateTripProgress } from "../utils/tripProgress";
import { getActiveTrip } from "../utils/activeTrip";

import { getTripById } from "../services/TripService";

// Icons
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaWallet,
    FaClock,
    FaCheckCircle,
    FaArrowLeft,
    FaFlag,
    FaPlusCircle,
    FaEdit,
    FaInfoCircle,
    FaSuitcase
} from "react-icons/fa";

export default function Itinerary() {
    const { tripId } = useParams();
    const activeTrip = getActiveTrip();
    const currentTripId = tripId || activeTrip?.tripId || activeTrip?.id;
    
    const navigate = useNavigate();
    
    const [trip, setTrip] = useState({});
    
    const [summary, setSummary] = useState({
        totalDays: 0,
        totalActivities: 0,
        totalCost: 0,
        status: "Planning"
    });

    const [itineraries, setItineraries] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const [itineraryData, setItineraryData] = useState({
        tripId: currentTripId,
        dayNumber: 1,
        title: "",
        description: "",
        location: "",
        startTime: "",
        endTime: "",
        estimatedCost: ""
    });
   
    useEffect(() => {
        if (!currentTripId) {
            navigate("/dashboard");
            return;
        }
        loadTrip();
        loadItineraries();

        const refreshItinerary = () => {
            loadTrip();
            loadItineraries();
        };

        window.addEventListener("booking:updated", refreshItinerary);
        return () => window.removeEventListener("booking:updated", refreshItinerary);
    }, [currentTripId]);

    const loadTrip = async () => {
        try {
            const response = await getTripById(currentTripId);
            setTrip(response.data);
        } catch(error) {
            console.log("Error loading trip:", error);
        }
    };

    const loadItineraries = async () => {
        try {
            const response = await getAllItineraries(currentTripId);
            const data = response.data.itineraries || [];
            setItineraries(data);

            const totalCost = data.reduce(
                (sum, item) => sum + Number(item.estimatedCost || 0),
                0
            );

            const totalDays = data.length > 0
                ? Math.max(...data.map(item => Number(item.dayNumber)))
                : 0;
                
            setSummary(prev => ({
                ...prev,
                totalDays: totalDays,
                totalActivities: data.length,
                totalCost: totalCost
            }));
        } catch(error) {
            console.log("Error loading itineraries:", error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setItineraryData({
            ...itineraryData,
            [name]: value
        });
    };
    
    const resetForm = () => {
        setItineraryData({
            tripId: currentTripId,
            dayNumber: 1,
            title: "",
            description: "",
            location: "",
            startTime: "",
            endTime: "",
            estimatedCost: ""
        });
    };
   
    const handleSave = async () => {
        try {
            setIsLoading(true);
            
            // Validate required fields
            if (!itineraryData.title.trim()) {
                alert("Please enter an activity title.");
                setIsLoading(false);
                return;
            }
            
            const request = {
                tripId: Number(currentTripId),
                dayNumber: Number(itineraryData.dayNumber),
                title: itineraryData.title.trim(),
                description: itineraryData.description.trim(),
                location: itineraryData.location.trim(),
                startTime: itineraryData.startTime,
                endTime: itineraryData.endTime,
                estimatedCost: Number(itineraryData.estimatedCost) || 0
            };
            
            if (editingId) {
                const response = await updateItinerary(editingId, request);
                alert(response.data.message || "Activity updated successfully!");
            } else {
                const response = await createItinerary(request);
                alert(response.data.message || "Activity added successfully!");
            }
            
            updateTripProgress(currentTripId, { 
                itineraryCreated: true, 
                tripStatus: "In Progress" 
            });
            markTripModule(currentTripId, "itinerary");
            resetForm();
            setEditingId(null);
            await loadItineraries();
        } catch(error) {
            console.log("Error saving itinerary:", error);
            alert(error.response?.data?.message || "Unable to save itinerary. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };
   
    const handleEdit = (activity) => {
        setEditingId(activity.itineraryId);
        setItineraryData({
            tripId: activity.tripId,
            dayNumber: activity.dayNumber,
            title: activity.title || "",
            description: activity.description || "",
            location: activity.location || "",
            startTime: activity.startTime
                ? activity.startTime.substring(0, 16)
                : "",
            endTime: activity.endTime
                ? activity.endTime.substring(0, 16)
                : "",
            estimatedCost: activity.estimatedCost || ""
        });
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
 
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this activity?");
        if (!confirmDelete) return;
        
        try {
            const response = await deleteItinerary(id);
            alert(response.data.message || "Activity deleted successfully!");
            await loadItineraries();
        } catch(error) {
            console.log("Error deleting itinerary:", error);
            alert("Unable to delete itinerary. Please try again.");
        }
    };

    const handleCancel = () => {
        setEditingId(null);
        resetForm();
    };

    const handleFinish = () => {
        if (itineraries.length === 0) {
            const confirmFinish = window.confirm(
                "You haven't added any activities yet. Are you sure you want to finish?"
            );
            if (!confirmFinish) return;
        }
        
        markTripModule(currentTripId, "itinerary");
        updateTripProgress(currentTripId, {
            tripStatus: "Completed"
        });
        alert("🎉 Congratulations!\n\nYour trip has been planned successfully.");
        navigate("/dashboard");
    };

    return (
        <div className="itinerary-page">
            {/* Background Decoration */}
            <div className="itinerary-bg-decoration">
                <div className="bg-shape shape-1"></div>
                <div className="bg-shape shape-2"></div>
                <div className="bg-shape shape-3"></div>
                <div className="bg-shape shape-4"></div>
            </div>

            <div className="itinerary-container">
                {/* Progress Section */}
                <div className="progress-section">
                    <div className="progress-header">
                        <div className="progress-title">
                            <h3>
                                <FaCalendarAlt className="section-icon" />
                                Trip Itinerary
                            </h3>
                            <p>Organize every activity of your journey in one place</p>
                        </div>
                        <div className="progress-step">Step 7 of 7</div>
                    </div>
                    <ProgressBar currentStep={7} />
                </div>

                {/* Summary Cards */}
                <SummaryCards
                    totalDays={summary.totalDays}
                    totalActivities={summary.totalActivities}
                    totalCost={summary.totalCost}
                    status={summary.status}
                />

                {/* Trip Summary */}
                <div className="trip-summary-card">
                    <div className="trip-summary-header">
                        <h3>
                            <FaInfoCircle className="header-icon" />
                            Trip Overview
                        </h3>
                    </div>
                    <div className="trip-summary-grid">
                        <div className="trip-summary-item">
                            <span className="item-label">
                                <FaSuitcase className="item-icon" />
                                Trip Name
                            </span>
                            <h4>{trip.tripName || "Untitled Trip"}</h4>
                        </div>
                        <div className="trip-summary-item">
                            <span className="item-label">
                                <FaMapMarkerAlt className="item-icon" />
                                Destination
                            </span>
                            <h4>{trip.destinationCity || "Not Set"}</h4>
                        </div>
                        <div className="trip-summary-item">
                            <span className="item-label">
                                <FaWallet className="item-icon" />
                                Budget
                            </span>
                            <h4>₹{trip.budget?.toLocaleString() || "0"}</h4>
                        </div>
                        <div className="trip-summary-item">
                            <span className="item-label">
                                <FaClock className="item-icon" />
                                Status
                            </span>
                            <h4>
                                <span className={`status-badge ${summary.status?.toLowerCase() || 'planning'}`}>
                                    {summary.status || "Planning"}
                                </span>
                            </h4>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="itinerary-content-grid">
                    {/* Left Column - Form */}
                    <div className="itinerary-left-column">
                        <div className="form-card">
                            <div className="card-header">
                                <h3>
                                    {editingId ? <FaEdit className="header-icon" /> : <FaPlusCircle className="header-icon" />}
                                    {editingId ? "Update Activity" : "Add New Activity"}
                                </h3>
                                {editingId && (
                                    <button className="cancel-btn" onClick={handleCancel}>
                                        Cancel
                                    </button>
                                )}
                            </div>
                            <ItineraryForm
                                itineraryData={itineraryData}
                                handleChange={handleChange}
                                handleSave={handleSave}
                                editingId={editingId}
                                handleCancel={handleCancel}
                                isLoading={isLoading}
                            />
                        </div>

                        {/* Quick Tips */}
                        <div className="tips-card">
                            <h3>
                                <FaInfoCircle className="tips-icon" />
                                Planning Tips
                            </h3>
                            <div className="tips-list">
                                <div className="tip-item">
                                    <span className="tip-emoji">💡</span>
                                    <div>
                                        <strong>Plan Day by Day</strong>
                                        <p>Organize activities by day for better flow</p>
                                    </div>
                                </div>
                                <div className="tip-item">
                                    <span className="tip-emoji">⏰</span>
                                    <div>
                                        <strong>Set Realistic Times</strong>
                                        <p>Allow buffer time between activities</p>
                                    </div>
                                </div>
                                <div className="tip-item">
                                    <span className="tip-emoji">💰</span>
                                    <div>
                                        <strong>Track Costs</strong>
                                        <p>Add estimated costs to stay within budget</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Activity List */}
                    <div className="itinerary-right-column">
                        <div className="activities-card">
                            <div className="card-header">
                                <h3>
                                    <FaFlag className="header-icon" />
                                    Planned Activities
                                </h3>
                                <span className="activity-count">
                                    {itineraries.length} Activity{itineraries.length !== 1 ? 's' : ''}
                                </span>
                            </div>
                            <ActivityList
                                itineraries={itineraries}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        </div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="navigation-buttons">
                    <button
                        className="back-btn"
                        onClick={() => navigate(`/expenses/${currentTripId}`)}
                    >
                        <FaArrowLeft /> Back
                    </button>
                    <button
                        className="finish-btn"
                        onClick={handleFinish}
                    >
                        Finish Planning <FaCheckCircle />
                    </button>
                </div>
            </div>
        </div>
    );
}