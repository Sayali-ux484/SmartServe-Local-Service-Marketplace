package com.smartserve.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.smartserve.model.Review;

public interface ReviewRepository extends MongoRepository<Review, String> {

    List<Review> findByServiceId(String serviceId);

    List<Review> findByReviewerId(String reviewerId);
}