package com.backend.foodies;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.core.MongoTemplate;

import jakarta.annotation.PostConstruct;

@SpringBootApplication
public class FoodiesApplication {

	public static void main(String[] args) {
		SpringApplication.run(FoodiesApplication.class, args);

	}

	@Autowired
	MongoTemplate mongoTemplate;

	@PostConstruct
	public void checkDB() {
		System.out.println("Connected DB:" + mongoTemplate.getDb().getName());
	}
}
