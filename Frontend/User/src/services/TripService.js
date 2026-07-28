import API from "../config/axiosConfig";

// Create Trip
export const createTrip = (trip) => {
    return API.post("/trip", trip);
};

// Get All Trips
export const getAllTrips = () => {
    return API.get("/trips");
};

// Get Trip By Id
export const getTripById = (tripId) => {
    return API.get(`/trips/${tripId}`);
};

// Update Trip
export const updateTrip = (tripId, trip) => {
    return API.put(`/trips/${tripId}`, trip);
};

// Delete Trip
export const deleteTrip = (tripId) => {
    return API.delete(`/trips/${tripId}`);
};