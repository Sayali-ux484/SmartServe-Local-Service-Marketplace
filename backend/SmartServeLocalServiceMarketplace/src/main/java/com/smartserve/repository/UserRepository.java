package com.smartserve.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.smartserve.model.User;

public interface UserRepository extends MongoRepository<User, String> {

    // custom method (used later for login)
    User findByEmail(String email);
    
    
}