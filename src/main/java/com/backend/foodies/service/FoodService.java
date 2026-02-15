package com.backend.foodies.service;

import org.springframework.web.multipart.MultipartFile;
import com.backend.foodies.io.FoodRequest;
import com.backend.foodies.io.FoodResponse;
import java.util.List;

public interface FoodService {

    public String uploadFoodImage(MultipartFile file);

    public FoodResponse addFood(FoodRequest request, MultipartFile file);

    public List<FoodResponse> getAllFood();

    FoodResponse readFood(String id);

    boolean deleteFile(String filename);

    void deleteFood(String id);

}
