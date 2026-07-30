package com.tripvibe.controller;

import com.tripvibe.dto.response.AdminDestinationResponse;
import com.tripvibe.dto.response.DestinationResponse;
import com.tripvibe.entity.Destination;
import com.tripvibe.repository.DestinationRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/destinations")
@CrossOrigin(origins = "http://localhost:5173")
public class DestinationController {


    private final DestinationRepository destinationRepository;


    public DestinationController(
            DestinationRepository destinationRepository
    ){
        this.destinationRepository = destinationRepository;
    }
@GetMapping("/admin/all")
public ResponseEntity<?> getAdminDestinations(){

    System.out.println("ADMIN DESTINATION API CALLED");

    try {

        List<Destination> destinations = destinationRepository.findAll();

        System.out.println("COUNT = " + destinations.size());


        for(Destination d : destinations){

            System.out.println(
                "ID: " + d.getId()
                + " NAME: " + d.getDestinationName()
                + " IMAGE: " + d.getImageUrl()
                + " PRICE: " + d.getPrice()
            );
        }


        return ResponseEntity.ok(destinations);


    } catch(Exception e){

        e.printStackTrace();

        return ResponseEntity
                .status(500)
                .body(e.toString());
    }
}

@GetMapping("/test")
public String test(){

    return "Destination Controller Working";

}
    // Normal destination API
    @GetMapping
    public ResponseEntity<List<DestinationResponse>> getAllDestinations(){

        List<DestinationResponse> destinations =
                destinationRepository.findAll()
                .stream()
                .map(destination -> {

                    DestinationResponse response =
                            new DestinationResponse();

                    response.setId(destination.getId());
                    response.setCountry(destination.getCountry());
                    response.setCity(destination.getCity());
                    response.setDestinationName(
                            destination.getDestinationName()
                    );
                    response.setDescription(
                            destination.getDescription()
                    );
                    response.setPrice(
                            destination.getPrice()
                    );
                    response.setRating(
                            destination.getRating()
                    );
                    response.setImageUrl(
                            destination.getImageUrl()
                    );
                    response.setBestSeason(
                            destination.getBestSeason()
                    );
                    response.setLatitude(
                            destination.getLatitude()
                    );
                    response.setLongitude(
                            destination.getLongitude()
                    );
                    response.setCreatedAt(
                            destination.getCreatedAt()
                    );

                    return response;

                })
                .toList();


        return ResponseEntity.ok(destinations);
    }
    @PostMapping
public ResponseEntity<?> addDestination(@RequestBody Destination destination) {

    try {
        System.out.println("Destination Name: " + destination.getDestinationName());
        System.out.println("City: " + destination.getCity());
        System.out.println("Country: " + destination.getCountry());
        System.out.println("Price: " + destination.getPrice());
        System.out.println("Image: " + destination.getImageUrl());

        Destination saved = destinationRepository.save(destination);

        return ResponseEntity.ok(saved);

    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.status(500).body(e.getMessage());
    }
}

}