package com.tripvibe.mapper;

import com.tripvibe.dto.request.DestinationRequest;
import com.tripvibe.dto.response.AdminDestinationResponse;
import com.tripvibe.dto.response.DestinationResponse;
import com.tripvibe.entity.Destination;

public class DestinationMapper {


    private DestinationMapper() {
    }


    // Create Entity
    public static Destination toEntity(DestinationRequest request) {

        Destination destination = new Destination();

        destination.setCountry(request.getCountry());
        destination.setCity(request.getCity());
        destination.setDestinationName(request.getDestinationName());
        destination.setDescription(request.getDescription());
        destination.setPrice(request.getPrice());

        destination.setRating(
                request.getRating() != null
                        ? request.getRating()
                        : 0.0
        );

        destination.setImageUrl(request.getImageUrl());
        destination.setBestSeason(request.getBestSeason());
        destination.setLatitude(request.getLatitude());
        destination.setLongitude(request.getLongitude());

        return destination;
    }



    // Update Entity
    public static void updateEntity(
            Destination destination,
            DestinationRequest request
    ) {

        destination.setCountry(request.getCountry());
        destination.setCity(request.getCity());
        destination.setDestinationName(request.getDestinationName());
        destination.setDescription(request.getDescription());
        destination.setPrice(request.getPrice());


        if(request.getRating() != null) {
            destination.setRating(request.getRating());
        }


        destination.setImageUrl(request.getImageUrl());
        destination.setBestSeason(request.getBestSeason());
        destination.setLatitude(request.getLatitude());
        destination.setLongitude(request.getLongitude());

    }




    // Normal Response
    public static DestinationResponse toResponse(
            Destination destination
    ){

        if(destination == null){
            return null;
        }


        DestinationResponse response = new DestinationResponse();

        response.setId(destination.getId());
        response.setCountry(destination.getCountry());
        response.setCity(destination.getCity());
        response.setDestinationName(destination.getDestinationName());
        response.setDescription(destination.getDescription());
        response.setPrice(destination.getPrice());
        response.setRating(destination.getRating());
        response.setImageUrl(destination.getImageUrl());
        response.setBestSeason(destination.getBestSeason());
        response.setLatitude(destination.getLatitude());
        response.setLongitude(destination.getLongitude());
        response.setCreatedAt(destination.getCreatedAt());


        return response;
    }





    // Admin Response (only required fields)
    public static AdminDestinationResponse toAdminResponse(
            Destination destination
    ){

        if(destination == null){
            return null;
        }


        AdminDestinationResponse response =
                new AdminDestinationResponse();


        response.setId(destination.getId());

        response.setDestinationName(
                destination.getDestinationName()
        );

        response.setImageUrl(
                destination.getImageUrl()
        );

        response.setPrice(
                destination.getPrice()
        );


        return response;
    }

}