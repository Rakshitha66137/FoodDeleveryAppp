package com.tap.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.tap.model.User;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    // Find user by email (useful for login)
    Optional<User> findByEmail(String email);

    // Check if email already exists (useful for registration)
    boolean existsByEmail(String email);
}
