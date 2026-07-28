import API from "../config/axiosConfig";

export const getGeoCode = (city) => {
  return API.post("/integrations/geocode", {
    city,
  });
};