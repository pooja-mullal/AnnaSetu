package dev.pooja.annasetu_server.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import dev.pooja.annasetu_server.auth.JwtUtil;

import dev.pooja.annasetu_server.entity.User;

import dev.pooja.annasetu_server.repository.UserRepository;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@CrossOrigin(origins = "http://localhost:3000")

public class UserController {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    // Get All Users

    @GetMapping("/users")

    public List<User> getAllUsers() {

        return userRepository.findAll();
    }

    // Delete User

    @DeleteMapping("/user/{id}")

    public String deleteUser(
            @PathVariable int id
    ) {

        userRepository.deleteById(id);

        return "User deleted successfully";
    }

    // Get Logged In User Profile

    @GetMapping("/profile")

    public User getProfile(
            HttpServletRequest request
    ) {

        String authHeader =
                request.getHeader("Authorization");

        String token =
                authHeader.substring(7);

        String username =
                jwtUtil.extractUsername(token);

        return userRepository
                .findByUsername(username);
    }

    // Update Profile

    @PutMapping("/profile")

    public User updateProfile(

            @RequestBody User updatedUser,

            HttpServletRequest request
    ) {

        String authHeader =
                request.getHeader("Authorization");

        String token =
                authHeader.substring(7);

        String username =
                jwtUtil.extractUsername(token);

        User existingUser =
                userRepository.findByUsername(username);

        existingUser.setUsername(
                updatedUser.getUsername()
        );

        existingUser.setPhone(
                updatedUser.getPhone()
        );

        existingUser.setAddress(
                updatedUser.getAddress()
        );

        existingUser.setBio(
                updatedUser.getBio()
        );

        existingUser.setProfileImage(
                updatedUser.getProfileImage()
        );

        return userRepository.save(existingUser);
    }
}