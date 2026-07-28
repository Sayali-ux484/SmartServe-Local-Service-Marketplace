package com.smartserve.controller;

import java.util.List;import jakarta.validation.Valid;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.smartserve.model.User;
import com.smartserve.repository.UserRepository;
import com.smartserve.util.JwtUtil;

@RestController
@RequestMapping("/api")

public class TestController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public User registerUser(@Valid @RequestBody User user) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        user.setPassword(encoder.encode(user.getPassword()));

        if (user.getRole() == null || user.getRole().isEmpty()) {
            user.setRole("USER");
        }

        return userRepository.save(user);
    }

    // Test API
    @GetMapping("/")
    public String test() {
        return "SmartServe Backend Running!";
    }
    
    
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public String loginUser(@RequestBody User user) {

        User existingUser = userRepository.findByEmail(user.getEmail());
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        if (existingUser == null) {
            return "User not found";
        }

        if (!encoder.matches(user.getPassword(), existingUser.getPassword())) {
            return "Invalid password";
        }

        String token = jwtUtil.generateToken(

                existingUser.getEmail(),

                existingUser.getRole()

        );

        return "Login successful, Token: " + token;
    }
    
    
    
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    
    
    
    

    
    
}