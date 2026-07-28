package com.smartserve.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.smartserve.model.Booking;
import com.smartserve.repository.BookingRepository;

import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    // Book Service
    @PreAuthorize("hasRole('USER')")
    @PostMapping("/create")
    public Booking createBooking(@Valid @RequestBody Booking booking){

        booking.setStatus("PENDING");

        return bookingRepository.save(booking);
    }

    // Get bookings by user
    @PreAuthorize("hasRole('USER')")
    @GetMapping("/user/{email}")
    public List<Booking> getUserBookings(@PathVariable String email) {
        return bookingRepository.findByUserEmail(email);
    }
    
    
    
 // Accept Booking
    @PreAuthorize("hasRole('PROVIDER')")
    @PutMapping("/accept/{id}")
    public Booking acceptBooking(@PathVariable String id) {

        Booking booking = bookingRepository.findById(id).orElse(null);

        if (booking != null) {
            booking.setStatus("ACCEPTED");
            return bookingRepository.save(booking);
        }

        return null;
    }
    
    
    
 // Complete Booking
    @PreAuthorize("hasRole('PROVIDER')")
    @PutMapping("/complete/{id}")
    public Booking completeBooking(@PathVariable String id) {

        Booking booking = bookingRepository.findById(id).orElse(null);

        if (booking != null) {
            booking.setStatus("COMPLETED");
            return bookingRepository.save(booking);
        }

        return null;
    }
    
    
    
    
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }
    
    
    
    
    
    
    
    
}