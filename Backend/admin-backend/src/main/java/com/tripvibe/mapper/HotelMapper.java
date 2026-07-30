package com.tripvibe.mapper;

import com.tripvibe.dto.request.HotelRequest;
import com.tripvibe.dto.response.HotelResponse;
import com.tripvibe.entity.Hotel;

public class HotelMapper {

    private HotelMapper() {
    }

    public static Hotel toEntity(HotelRequest request) {
        Hotel hotel = new Hotel();
        hotel.setHotelName(request.getHotelName());
        hotel.setAddress(request.getAddress());
        hotel.setRating(request.getRating() != null ? request.getRating() : 0.0);
        hotel.setPrice(request.getPrice());
        hotel.setAmenities(request.getAmenities());
        hotel.setImage(request.getImage());
        return hotel;
    }

    public static void updateEntity(Hotel hotel, HotelRequest request) {
        hotel.setHotelName(request.getHotelName());
        hotel.setAddress(request.getAddress());
        if (request.getRating() != null) {
            hotel.setRating(request.getRating());
        }
        hotel.setPrice(request.getPrice());
        hotel.setAmenities(request.getAmenities());
        hotel.setImage(request.getImage());
    }

    public static HotelResponse toResponse(Hotel hotel) {
        if (hotel == null) {
            return null;
        }
        HotelResponse response = new HotelResponse();
        response.setId(hotel.getId());
        response.setHotelName(hotel.getHotelName());
        response.setAddress(hotel.getAddress());
        response.setRating(hotel.getRating());
        response.setPrice(hotel.getPrice());
        response.setAmenities(hotel.getAmenities());
        response.setImage(hotel.getImage());
        return response;
    }
}
