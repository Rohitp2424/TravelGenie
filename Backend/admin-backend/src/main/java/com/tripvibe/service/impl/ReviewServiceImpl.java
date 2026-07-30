package com.tripvibe.service.impl;


import com.tripvibe.dto.request.ReviewRequest;
import com.tripvibe.dto.response.ReviewResponse;
import com.tripvibe.entity.Review;
import com.tripvibe.exception.BadRequestException;
import com.tripvibe.exception.ResourceNotFoundException;
import com.tripvibe.mapper.ReviewMapper;
import com.tripvibe.repository.ReviewRepository;
import com.tripvibe.repository.UserRepository;
import com.tripvibe.repository.DestinationRepository;
import com.tripvibe.repository.TripRepository;
import com.tripvibe.service.ReviewService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;


@Service
public class ReviewServiceImpl implements ReviewService {


    private final ReviewRepository reviewRepository;

    private final UserRepository userRepository;

    private final DestinationRepository destinationRepository;

    private final TripRepository tripRepository;



    public ReviewServiceImpl(
            ReviewRepository reviewRepository,
            UserRepository userRepository,
            DestinationRepository destinationRepository,
            TripRepository tripRepository
    ){

        this.reviewRepository = reviewRepository;
        this.userRepository = userRepository;
        this.destinationRepository = destinationRepository;
        this.tripRepository = tripRepository;

    }




    @Override
    @Transactional
    public ReviewResponse create(
            Long userId,
            ReviewRequest request
    ){

        if(request.getDestinationId()==null &&
           request.getTripId()==null){

            throw new BadRequestException(
                    "Destination or Trip required"
            );
        }



        Review review = new Review();


        review.setUserId(userId);


        review.setRating(
                request.getRating()
        );


        review.setComment(
                request.getComment()
        );


        review.setDestinationId(
                request.getDestinationId()
        );


        review.setTripId(
                request.getTripId()
        );


        review.setLikeCount(0);



        reviewRepository.save(review);



        return ReviewMapper.toResponse(review);

    }





    @Override
    public void delete(
            Long userId,
            Long reviewId
    ){

        Review review =
                reviewRepository.findById(reviewId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Review",
                                "id",
                                reviewId
                        )
                );


        if(!review.getUserId().equals(userId)){

            throw new RuntimeException(
                    "Unauthorized"
            );

        }


        reviewRepository.delete(review);

    }







    @Override
    public List<ReviewResponse> getByDestination(
            Long destinationId
    ){

        return reviewRepository
                .findAll()
                .stream()
                .filter(r ->
                        destinationId.equals(
                                r.getDestinationId()
                        )
                )
                .map(ReviewMapper::toResponse)
                .toList();

    }






    @Override
    public List<ReviewResponse> getByTrip(
            Long tripId
    ){

        return reviewRepository
                .findAll()
                .stream()
                .filter(r ->
                        tripId.equals(
                                r.getTripId()
                        )
                )
                .map(ReviewMapper::toResponse)
                .toList();

    }







    @Override
    @Transactional
    public ReviewResponse likeReview(Long reviewId){


        Review review =
                reviewRepository.findById(reviewId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Review",
                                "id",
                                reviewId
                        )
                );


        Integer likes =
                review.getLikeCount();


        if(likes==null){
            likes=0;
        }


        review.setLikeCount(
                likes+1
        );


        reviewRepository.save(review);


        return ReviewMapper.toResponse(review);

    }







    @Override
    @Transactional(readOnly = true)
    public List<ReviewResponse> getAllReviews(){


        return reviewRepository.findAll()
                .stream()
                .map(ReviewMapper::toResponse)
                .toList();

    }


}