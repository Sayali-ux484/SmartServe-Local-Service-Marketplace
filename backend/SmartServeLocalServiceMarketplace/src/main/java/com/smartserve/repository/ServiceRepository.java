package com.smartserve.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.smartserve.model.Service;

public interface ServiceRepository extends MongoRepository<Service, String> {
}