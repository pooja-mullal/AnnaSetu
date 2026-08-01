package dev.pooja.annasetu_server.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import dev.pooja.annasetu_server.entity.Food;

public interface FoodRepository extends JpaRepository<Food, Integer> {
	List<Food> findByAddedBy(String addedBy);
}