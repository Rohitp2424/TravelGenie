import API from "../config/axiosConfig";

export const searchTrips = (keyword) => {
    return API.get("/trips/search", {
        params: {
            keyword
        }
    });
};