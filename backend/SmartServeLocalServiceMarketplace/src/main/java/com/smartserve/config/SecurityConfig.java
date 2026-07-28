package com.smartserve.config;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

import com.smartserve.security.JwtFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    @Autowired
    private JwtFilter jwtFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

    	http
    	.csrf(csrf -> csrf.disable())

    	.authorizeHttpRequests(auth -> auth

    	        // Public APIs
    	        .requestMatchers(
    	                "/api/register",
    	                "/api/login"
    	        ).permitAll()

    	        // ADMIN APIs
    	        .requestMatchers(
    	                "/api/services/add",
    	                "/api/users",
    	                "/api/bookings/all"
    	        )
    	        .hasRole("ADMIN")
    	        
    	        // PROVIDER APIs
    	        .requestMatchers(
    	                "/api/bookings/accept/**",
    	                "/api/bookings/complete/**"
    	        )
    	        .hasRole("PROVIDER")

    	        // USER APIs
    	     // USER APIs
    	        .requestMatchers(
    	                "/api/bookings/create",
    	                "/api/bookings/user/**",
    	                "/api/reviews/add"
    	        )
    	        .hasRole("USER")

    	        // Everything else
    	        .anyRequest().authenticated()

    	)

    	.addFilterBefore(
    	        jwtFilter,
    	        UsernamePasswordAuthenticationFilter.class
    	);
    	
        return http.build();
    }
}