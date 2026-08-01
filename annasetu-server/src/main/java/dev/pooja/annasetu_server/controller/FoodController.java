package dev.pooja.annasetu_server.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import dev.pooja.annasetu_server.auth.JwtUtil;
import dev.pooja.annasetu_server.entity.Food;
import dev.pooja.annasetu_server.repository.FoodRepository;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class FoodController {

	@Autowired
	private FoodRepository foodRepository;
	@Autowired
	private JwtUtil jwtUtil;

	@PostMapping("/addFood")
	public Food addFood(@RequestBody Food food, HttpServletRequest request) {

		// Get token

		String authHeader = request.getHeader("Authorization");

		String token = authHeader.substring(7);

		// Extract username

		String username = jwtUtil.extractUsername(token);

		// Save owner

		food.setAddedBy(username);

		return foodRepository.save(food);
	}

	@GetMapping("/foods")
	public List<Food> getAllFoods() {

		return foodRepository.findAll();
	}

	@DeleteMapping("/food/{id}")
	public String deleteFood(@PathVariable int id) {

		foodRepository.deleteById(id);

		return "Food deleted successfully";
	}

	@PutMapping("/food/{id}")
	public Food updateFood(@PathVariable int id, @RequestBody Food updatedFood) {

		Food food = foodRepository.findById(id).orElse(null);

		if (food != null) {

			food.setFoodName(updatedFood.getFoodName());
			food.setQuantity(updatedFood.getQuantity());
			food.setLocation(updatedFood.getLocation());
			food.setType(updatedFood.getType());
			food.setStatus(updatedFood.getStatus());

			return foodRepository.save(food);
		}

		return null;
	}

	@GetMapping("/myfoods")
	public List<Food> getMyFoods(HttpServletRequest request) {

		String authHeader = request.getHeader("Authorization");

		String token = authHeader.substring(7);

		String username = jwtUtil.extractUsername(token);

		return foodRepository.findByAddedBy(username);
	}
}