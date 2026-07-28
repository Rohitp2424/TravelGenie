import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getTripById, updateTrip } from "../services/TripService";
import "../styles/UpdateTrip.css"; // We will create this styling next

export default function UpdateTripComponent() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // Exact match to your Backend Request structure
    const [formData, setFormData] = useState({
        tripName: "",
        description: "",
        source: "",
        destination: "",
        startDate: "",
        endDate: "",
        budget: 0,
        visibility: "PRIVATE"
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            const loadTripDetails = async () => {
                try {
                    const response = await getTripById(id);
                    const data = response.data;
                    
                    // Map incoming fields safely to backend payload format
                    setFormData({
                        tripName: data.tripName || "",
                        description: data.description || "",
                        source: data.source || data.sourceCity || "", 
                        destination: data.destination || data.destinationCity || "",
                        startDate: data.startDate || "",
                        endDate: data.endDate || "",
                        budget: data.budget || 0,
                        visibility: data.visibility || "PRIVATE"
                    });
                } catch (error) {
                    console.error("Failed to load trip details", error);
                    alert("Error loading trip details.");
                } finally {
                    setLoading(false);
                }
            };
            loadTripDetails();
        } else {
            setLoading(false);
        }
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === "budget" ? Number(value) : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Sends the exact JSON payload format your backend requires
            const response = await updateTrip(id, formData);
            
            // Backend returns: { tripId: X, message: "...", updatedAt: "..." }
            alert(response.data.message || "Trip updated successfully!");
            navigate("/trips");
        } catch (error) {
            console.error("Failed to update trip", error);
            alert("Failed to update trip. Please check your inputs.");
        }
    };

    if (loading) return <div className="loading">Loading trip data...</div>;

    return (
        <div className="plan-trip-page">
            <div className="form-card">
                <h2>Edit Trip Details</h2>
                <form onSubmit={handleSubmit} className="modern-form">
                    
                    <div className="form-group">
                        <label>Trip Name</label>
                        <input type="text" name="tripName" value={formData.tripName} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea name="description" rows="3" value={formData.description} onChange={handleChange} required />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Source</label>
                            <input type="text" name="source" value={formData.source} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Destination</label>
                            <input type="text" name="destination" value={formData.destination} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Start Date</label>
                            <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>End Date</label>
                            <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Budget (₹)</label>
                            <input type="number" name="budget" value={formData.budget} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Visibility</label>
                            <select name="visibility" value={formData.visibility} onChange={handleChange}>
                                <option value="PRIVATE">Private</option>
                                <option value="PUBLIC">Public</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="cancel-btn" onClick={() => navigate("/trips")}>Cancel</button>
                        <button type="submit" className="submit-btn">Update Trip</button>
                    </div>
                </form>
            </div>
        </div>
    );
}