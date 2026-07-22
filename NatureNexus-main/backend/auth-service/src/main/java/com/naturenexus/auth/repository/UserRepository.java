package com.naturenexus.auth.repository;

import com.naturenexus.auth.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

    /** Used during login to find a user by username only (password verified via BCrypt). */
    Optional<User> findByUsername(String username);

    /** Used during signup to check for duplicate email. */
    Optional<User> findByEmail(String email);

    /** Legacy method — kept for backward compatibility. */
    Optional<User> findByUsernameAndPassword(String username, String password);
}
