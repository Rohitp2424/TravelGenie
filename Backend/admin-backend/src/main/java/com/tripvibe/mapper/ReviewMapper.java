package com.tripvibe.mapper;

import com.tripvibe.dto.response.ReviewResponse;
import com.tripvibe.entity.Review;


public class ReviewMapper {


    private ReviewMapper(){

    }


    public static ReviewResponse toResponse(Review review){

        if(review == null){
            return null;
        }


        ReviewResponse response = new ReviewResponse();


        response.setId(review.getId());


        response.setUserId(
                review.getUserId()
        );


        response.setDestinationId(
                review.getDestinationId()
        );


        response.setTripId(
                review.getTripId()
        );


        response.setRating(
                review.getRating()
        );


        response.setComment(
                review.getComment()
        );


        response.setLikeCount(
                review.getLikeCount() != null
                ? review.getLikeCount()
                : 0
        );


        response.setCreatedAt(
                review.getCreatedAt()
        );


        return response;

    }

}