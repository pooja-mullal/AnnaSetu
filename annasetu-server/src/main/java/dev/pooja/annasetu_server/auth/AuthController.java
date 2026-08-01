package dev.pooja.annasetu_server.auth;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import dev.pooja.annasetu_server.entity.User;
import dev.pooja.annasetu_server.repository.UserRepository;
@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

	@Autowired
	private UserRepository userRepository;

	@PostMapping("/register")
	public String registerUser(@RequestBody User user) {

		// Prevent ADMIN registration

		if (user.getRole().equals("ADMIN")) {

			return "ADMIN registration not allowed";
		}

		// Check username already exists

		User existingUser = userRepository.findByUsername(user.getUsername());

		if (existingUser != null) {

			return "Username already exists";
		}

		userRepository.save(user);

		return "User Registered Successfully";
	}

	@PostMapping("/login")
	public String login(@RequestBody User loginUser) {

		User user = userRepository.findByUsername(loginUser.getUsername());

		if (user != null && user.getPassword().equals(loginUser.getPassword())) {

			return JwtUtil.generateToken(user.getUsername(), user.getRole());
		}

		return "Invalid Username or Password";
	}
}