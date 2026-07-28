package com.smartserve.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.smartserve.model.Service;
import com.smartserve.repository.ServiceRepository;

import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/services")
public class ServiceController {

    @Autowired
    private ServiceRepository serviceRepository;

    // Add Service
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/add")
    public Service addService(@Valid @RequestBody Service service){
        return serviceRepository.save(service);
    }

    // Get All Services
    @GetMapping("/all")
    public List<Service> getAllServices() {
        return serviceRepository.findAll();
    }
}