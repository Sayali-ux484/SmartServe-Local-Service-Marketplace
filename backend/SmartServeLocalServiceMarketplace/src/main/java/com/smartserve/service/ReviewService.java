package com.smartserve.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.smartserve.model.Review;
import com.smartserve.repository.ReviewRepository;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    // Add Review with validation
    public Review addReview(Review review) {
        if (review.getRating() < 1 || review.getRating() > 5) {
            throw new RuntimeException("Rating must be between 1 and 5");
        }

        return reviewRepository.save(review);
    }
    
    
  
   
    
    

    public List<Review> getReviewsByService(String serviceId) {
        return reviewRepository.findByServiceId(serviceId);
    }

    public List<Review> getReviewsByUser(String reviewerId) {
        return reviewRepository.findByReviewerId(reviewerId);
        
   
    
        
    
        
        
        
    }
}