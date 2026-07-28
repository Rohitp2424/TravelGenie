import API from "../config/axiosConfig";

/*
====================================
Search Flights
POST /integrations/flights
====================================
*/

export const searchFlights = (request) => {

    return API.post(

        "/integrations/flights",

        request

    );

};