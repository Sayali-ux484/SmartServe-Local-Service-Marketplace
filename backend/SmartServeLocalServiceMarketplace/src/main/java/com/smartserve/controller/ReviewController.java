package com.smartserve.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.smartserve.model.Review;
import com.smartserve.service.ReviewService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    // Add Review
    @PreAuthorize("hasRole('USER')")
    @PostMapping("/add")
    public Review addReview(@Valid @RequestBody Review review){
        return reviewService.addReview(review);
    }

    // Get Reviews by Service
    @GetMapping("/service/{serviceId}")
    public List<Review> getServiceReviews(@PathVariable String serviceId) {
        return reviewService.getReviewsByService(serviceId);
    }

    // Get Reviews by User
    @GetMapping("/user/{reviewerId}")
    public List<Review> getUserReviews(@PathVariable String reviewerId) {
        return reviewService.getReviewsByUser(reviewerId);
    }
}