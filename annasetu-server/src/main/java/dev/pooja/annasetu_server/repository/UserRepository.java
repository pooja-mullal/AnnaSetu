package dev.pooja.annasetu_server.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import dev.pooja.annasetu_server.entity.User;

public interface UserRepository
        extends JpaRepository<User, Integer> {

    User findByUsername(String username);

    User findByEmail(String email);
}