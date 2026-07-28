import API from "../config/axiosConfig";

/*
====================================
GET Weather
GET /integrations/weather?city=
====================================
*/

export const getWeather = (city) => {

    return API.get("/integrations/weather", {

        params: {
            city
        }

    });

};