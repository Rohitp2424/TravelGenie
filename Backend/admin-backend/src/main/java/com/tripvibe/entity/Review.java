package com.tripvibe.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;


@Entity
@Table(name = "reviews")
public class Review {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @Column(length = 2000)
    private String comment;


    @Column(name = "created_at")
    private LocalDateTime createdAt;


    @Column(name = "like_count")
    private Integer likeCount = 0;


    @Column(nullable = false)
    private Integer rating;


    @Column(name = "destination_id")
    private Long destinationId;


    @Column(name = "trip_id")
    private Long tripId;


    @Column(name = "user_id", nullable = false)
    private Long userId;



    // Constructor
    public Review() {
    }



    // Getters

    public Long getId() {
        return id;
    }


    public String getComment() {
        return comment;
    }


    public LocalDateTime getCreatedAt() {
        return createdAt;
    }


    public Integer getLikeCount() {
        return likeCount;
    }


    public Integer getRating() {
        return rating;
    }


    public Long getDestinationId() {
        return destinationId;
    }


    public Long getTripId() {
        return tripId;
    }


    public Long getUserId() {
        return userId;
    }



    // Setters

    public void setId(Long id) {
        this.id = id;
    }


    public void setComment(String comment) {
        this.comment = comment;
    }


    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }


    public void setLikeCount(Integer likeCount) {
        this.likeCount = likeCount;
    }


    public void setRating(Integer rating) {
        this.rating = rating;
    }


    public void setDestinationId(Long destinationId) {
        this.destinationId = destinationId;
    }


    public void setTripId(Long tripId) {
        this.tripId = tripId;
    }


    public void setUserId(Long userId) {
        this.userId = userId;
    }



    // Automatically set created time before saving

    @PrePersist
    public void prePersist() {

        if(createdAt == null) {
            createdAt = LocalDateTime.now();
        }

        if(likeCount == null) {
            likeCount = 0;
        }

    }

}