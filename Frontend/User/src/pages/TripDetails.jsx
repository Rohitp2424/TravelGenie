import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTripById } from "../services/TripService";
import { getActiveTrip, setActiveTrip } from "../utils/activeTrip";
import { 
  FaArrowLeft, FaCalendarAlt, FaMoneyBillWave, 
  FaPlaneDeparture, FaPlaneArrival, FaGlobe, FaLock, FaMapMarkerAlt 
} from "react-icons/fa";
import "../styles/TripDetails.css"; 

export default function TripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTripDetails = async () => {
      try {
        const response = await getTripById(id);
        const tripData = response.data.trip || response.data;
        setTrip(tripData);
        setActiveTrip(tripData);
      } catch (error) {
        console.error("Error loading trip details:", error);
        alert("Unable to load trip overview details.");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchTripDetails();
  }, [id]);

  if (loading) return <div className="details-loading">Gathering your trip plan...</div>;
  if (!trip) return <div className="details-loading">No trip profile found.</div>;

  return (
    <div className="trip-details-page">
      {/* Navigation header */}
      <div className="details-nav">
        <button className="back-to-trips-btn" onClick={() => navigate("/")}>
          <FaArrowLeft /> Back to Home
        </button>
      </div>

      {/* Main Container Card */}
      <div className="details-profile-card">
        
        {/* Top Header Panel */}
        <div className="profile-header">
          <div className="title-area">
            <h1><FaMapMarkerAlt className="marker-icon" /> {trip.tripName}</h1>
            <p className="subtitle-desc">{trip.description || "No description provided for this trip."}</p>
          </div>
          <div className="badges-area">
            <span className={`status-tag ${trip.status?.toLowerCase()}`}>
              {trip.status}
            </span>
            <span className={`privacy-tag ${trip.visibility === "PUBLIC" ? "pub" : "priv"}`}>
              {trip.visibility === "PUBLIC" ? <FaGlobe /> : <FaLock />} {trip.visibility}
            </span>
          </div>
        </div>

        <hr className="divider-line" />

        {/* Info Grid */}
        <div className="profile-grid">
          
          {/* Route Info */}
          <div className="info-block destination-block">
            <h3>Route Information</h3>
            <div className="route-display">
              <div className="station">
                <FaPlaneDeparture className="plane-up" />
                <label>Leaving From</label>
                p{trip.sourceCity || "Not Provided"}
              </div>
              <div className="route-arrow">➔</div>
              <div className="station">
                <FaPlaneArrival className="plane-down" />
                <label>Heading To</label>
                p{trip.destinationCity || "Not Provided"}
              </div>
            </div>
          </div>

          {/* Time & Schedule Info */}
          <div className="info-block timeline-block">
            <h3>Travel Timeline</h3>
            <div className="timeline-row">
              <FaCalendarAlt className="date-icon start" />
              <div>
                <label>Check-in Date</label>
                <p>{trip.startDate}</p>
              </div>
            </div>
            <div className="timeline-row">
              <FaCalendarAlt className="date-icon end" />
              <div>
                <label>Return Date</label>
                <p>{trip.endDate}</p>
              </div>
            </div>
          </div>

          {/* Budgeting Display */}
          <div className="info-block finance-block">
            <h3>Financial Blueprint</h3>
            <div className="money-strip">
              <FaMoneyBillWave className="cash-icon" />
              <div>
                <label>Total Allocated Budget</label>
                <h2>₹{Number(trip.budget || 0).toLocaleString("en-IN")}</h2>
              </div>
            </div>
          </div>

        </div>

        {/* Action Panel */}
        <div className="details-footer-actions">
          <button 
            className="action-edit"
            onClick={() => navigate(`/plan-trip/${trip.tripId}`)}
          >
            Modify Details
          </button>
          <button 
            className="action-workspace"
            onClick={() => navigate(`/trip-members/${trip.tripId}`)} 
          >
            Next: Members →
          </button>
        </div>

      </div>
    </div>
  );
}