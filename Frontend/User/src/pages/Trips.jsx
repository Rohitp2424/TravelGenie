import "../styles/Trips.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllTrips, deleteTrip } from "../services/TripService";
import { calculateTripProgress, getNextModuleRoute } from "../utils/tripProgress";
import { setActiveTrip } from "../utils/activeTrip";

import {
  FaMapMarkerAlt,
  FaPlaneDeparture,
  FaPlaneArrival,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaEye,
  FaEdit,
  FaTrash,
  FaGlobe,
  FaLock,
  FaClock,
  FaRoute,
  FaBriefcase,
  FaCheckCircle
} from "react-icons/fa";

export default function Trips() {

    const navigate = useNavigate();

    const [trips, setTrips] = useState([]);
    const [filteredTrips, setFilteredTrips] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [sortBy, setSortBy] = useState("latest");

    const [loading, setLoading] = useState(true);
    const [tripProgressMap, setTripProgressMap] = useState({});

    useEffect(() => {
        fetchTrips();
    }, []);

    useEffect(() => {
        filterTrips();
    }, [trips, search, statusFilter, sortBy]);

    const fetchTrips = async () => {

        try {

            const response = await getAllTrips();

            const tripList = response.data.trips || [];
            setTrips(tripList);
            const progressMap = {};
            tripList.forEach((trip) => {
                progressMap[trip.tripId] = calculateTripProgress(trip.tripId);
            });
            setTripProgressMap(progressMap);

        } catch (error) {

            console.error(error);
            alert("Unable to fetch trips");

        } finally {

            setLoading(false);

        }
    };

    const filterTrips = () => {

        let data = [...trips];

        // Search
        if (search) {

            data = data.filter((trip) =>
                trip.tripName
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        // Filter
        if (statusFilter !== "ALL") {

            data = data.filter(
                (trip) => trip.status === statusFilter
            );
        }

        // Sort
        if (sortBy === "latest") {

            data.sort(
                (a, b) =>
                    new Date(b.createdAt) -
                    new Date(a.createdAt)
            );

        } else if (sortBy === "budget") {

            data.sort((a, b) => b.budget - a.budget);

        }

        setFilteredTrips(data);
    };

    const getStatusClass = (status) => {

        switch (status) {

            case "PLANNED":
            case "Planning":
                return "planned";

            case "ONGOING":
            case "In Progress":
                return "ongoing";

            case "COMPLETED":
            case "Completed":
                return "completed";

            case "CANCELLED":
                return "cancelled";

            default:
                return "";
        }
    };

    const getVisibilityClass = (visibility) => {

        return visibility === "PUBLIC"
            ? "public"
            : "private";
    };

    const handleDelete = async (tripId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this trip?");
        if (!confirmDelete) return;

        try {
            await deleteTrip(tripId);
            alert("Trip deleted successfully!");
            setTrips(trips.filter(t => t.tripId !== tripId));
            const nextMap = { ...tripProgressMap };
            delete nextMap[tripId];
            setTripProgressMap(nextMap);
        } catch (error) {
            console.error("Failed to delete trip:", error);
            alert("Failed to delete the trip. Please try again.");
        }
    };

    const handleContinue = (tripId) => {
        const selectedTrip = trips.find((trip) => trip.tripId === tripId);
        if (selectedTrip) {
            setActiveTrip(selectedTrip);
        }
        navigate(getNextModuleRoute(tripId));
    };

    if (loading) {

        return (
            <div className="loading">
                Loading Trips...
            </div>
        );
    }

    return (

        <div className="trips-page">

            {/* Header */}

            <div className="trip-header">

                <div>

                    <h2>Trip Dashboard</h2>

                    <p className="trip-count">
                        {filteredTrips.length} Trips
                    </p>

                </div>

                <button
                    className="create-btn"
                    onClick={() => navigate("/plan-trip")}
                >
                    + Create Trip
                </button>

            </div>

            {/* Filters */}

            <div className="trip-controls">

                <input
                    type="text"
                    placeholder="Search Trips..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                />

                <select
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                >
                    <option value="ALL">All Status</option>
                    <option value="PLANNED">Planned</option>
                    <option value="ONGOING">Ongoing</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>

                <select
                    value={sortBy}
                    onChange={(e) =>
                        setSortBy(e.target.value)
                    }
                >
                    <option value="latest">
                        Latest
                    </option>

                    <option value="budget">
                        Budget
                    </option>
                </select>

            </div>

            {/* Empty */}

            {filteredTrips.length === 0 ? (

                <div className="no-trips">

                    <h3>No Trips Found</h3>

                    <p>
                        Create your first trip.
                    </p>

                </div>

            ) : (

                <div className="trip-list">

                    {filteredTrips.map((trip) => {
                        const progress = tripProgressMap[trip.tripId] || calculateTripProgress(trip.tripId);
                        const progressPercent = Math.min(progress.percentage || 0, 100);
                        const statusValue = progress.status || trip.status || "Planning";

                        return (
                            <div className="trip-card" key={trip.tripId}>
                                <div className="trip-card-top">
                                    <div className="trip-card-title-row">
                                        <div className="trip-icon-badge">
                                            <FaMapMarkerAlt />
                                        </div>
                                        <div>
                                            <h3>{trip.tripName}</h3>
                                            <p className="trip-destination">{trip.destinationCity || trip.destination}</p>
                                        </div>
                                    </div>
                                    <span className={`status-badge ${getStatusClass(statusValue)}`}>
                                        {statusValue}
                                    </span>
                                </div>

                                <div className="trip-progress-block">
                                    <div className="progress-meta">
                                        <span>Progress</span>
                                        <strong>{progressPercent}%</strong>
                                    </div>
                                    <div className="progress-bar-track">
                                        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
                                    </div>
                                    <p className="current-step">Current Step: {progress.completedModules?.length ? `${progress.completedModules.length}/7` : "0/7"}</p>
                                </div>

                                <p className="description">
                                    {trip.description || "Plan your upcoming journey with flights, hotels, budget and itinerary."}
                                </p>

                                <div className="trip-info">
                                    <p><FaPlaneDeparture /> {trip.sourceCity || trip.source}</p>
                                    <p><FaPlaneArrival /> {trip.destinationCity || trip.destination}</p>
                                    <p><FaCalendarAlt /> {trip.startDate}</p>
                                    <p><FaCalendarAlt /> {trip.endDate}</p>
                                    <p><FaMoneyBillWave /> ₹{trip.budget}</p>
                                    <p><FaBriefcase /> {trip.membersCount || 0} Members</p>
                                </div>

                                <div className="trip-card-footer">
                                    <div className="trip-card-footer-item">
                                        <FaClock />
                                        <span>{trip.updatedAt ? new Date(trip.updatedAt).toLocaleDateString() : "Recently updated"}</span>
                                    </div>
                                    <div className="trip-card-footer-item">
                                        <FaRoute />
                                        <span>{progress.completedModules?.includes("itinerary") ? "Ready to review" : "In planning"}</span>
                                    </div>
                                </div>

                                <div className="badge-row">
                                    <span className={`visibility-badge ${getVisibilityClass(trip.visibility)}`}>
                                        {trip.visibility === "PUBLIC" ? <FaGlobe /> : <FaLock />} {trip.visibility}
                                    </span>
                                    <span className="chip-pill"><FaCheckCircle /> {progress.completedModules?.length ? `${progress.completedModules.length} modules` : "0 modules"}</span>
                                </div>

                                <div className="card-buttons">
                                    <button className="view-btn" onClick={() => {
                                        setActiveTrip(trip);
                                        navigate(`/trip/${trip.tripId}`);
                                    }}>
                                        <FaEye /> View Details
                                    </button>
                                    <button className="edit-btn" onClick={() => navigate(`/plan-trip/${trip.tripId}`)}>
                                        <FaEdit /> Edit
                                    </button>
                                    <button className="continue-btn" onClick={() => handleContinue(trip.tripId)}>
                                        Continue
                                    </button>
                                    <button className="delete-btn" onClick={() => handleDelete(trip.tripId)}>
                                        <FaTrash /> Delete
                                    </button>
                                </div>
                            </div>
                        );
                    })}

                </div>

            )}

        </div>
    );
}