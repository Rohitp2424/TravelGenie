import API from "../config/axiosConfig";

/*
====================================
Create Itinerary
POST /api/user/v1/itinerary
====================================
*/
export const createItinerary = (itineraryData) => {

    return API.post(
        "/itinerary",
        itineraryData
    );

};


/*
====================================
Get All Itineraries By Trip
GET /api/user/v1/trip/{tripId}/itineraries
====================================
*/
export const getAllItineraries = (tripId) => {

    return API.get(
        `/trip/${tripId}/itineraries`
    );

};


/*
====================================
Get Itinerary By Id
GET /api/user/v1/itinerary/{itineraryId}
====================================
*/
export const getItineraryById = (itineraryId) => {

    return API.get(
        `/itinerary/${itineraryId}`
    );

};


/*
====================================
Update Itinerary
PUT /api/user/v1/itinerary/{itineraryId}
====================================
*/
export const updateItinerary = (

    itineraryId,
    itineraryData

) => {

    return API.put(

        `/itinerary/${itineraryId}`,

        itineraryData

    );

};


/*
====================================
Delete Itinerary
DELETE /api/user/v1/itinerary/{itineraryId}
====================================
*/
export const deleteItinerary = (itineraryId) => {

    return API.delete(
        `/itinerary/${itineraryId}`
    );

};