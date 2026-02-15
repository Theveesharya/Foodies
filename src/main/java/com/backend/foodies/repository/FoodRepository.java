package com.backend.foodies.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.backend.foodies.entity.FoodEntity;

public interface FoodRepository extends MongoRepository<FoodEntity, String> {

}
