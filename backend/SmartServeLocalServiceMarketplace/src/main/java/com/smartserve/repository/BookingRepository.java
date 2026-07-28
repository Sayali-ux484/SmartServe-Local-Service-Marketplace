package com.smartserve.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.smartserve.model.Booking;

import java.util.List;
import java.util.Optional;

public interface BookingRepository extends MongoRepository<Booking, String> {

    List<Booking> findByUserEmail(String userEmail);
    
    Optional<Booking> findById(String id);
    
}