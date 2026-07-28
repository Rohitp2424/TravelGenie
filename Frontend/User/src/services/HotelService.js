import API from "../config/axiosConfig";

/*
====================================
Search Hotels
POST /api/user/v1/integrations/hotels
====================================
*/

export const searchHotels = (hotelRequest) => {

    return API.post(

        "/integrations/hotels",

        hotelRequest

    );

};