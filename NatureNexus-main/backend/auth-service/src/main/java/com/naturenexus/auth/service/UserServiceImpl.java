package com.naturenexus.auth.service;

import com.naturenexus.auth.model.User;
import com.naturenexus.auth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public List<User> getAllUsers() {
        return userRepo.findAll();
    }

    @Override
    public User getUserById(int id) {
        return userRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));
    }

    /**
     * Registers a new user.
     * Checks for duplicate username/email, then hashes password with BCrypt.
     */
    @Override
    public User createUser(User user) {
        // Duplicate username check
        if (userRepo.findByUsername(user.getUsername()).isPresent()) {
            throw new RuntimeException("Username already taken: " + user.getUsername());
        }
        // Duplicate email check
        if (user.getEmail() != null && userRepo.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered: " + user.getEmail());
        }
        // Hash password before persisting
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepo.save(user);
    }

    /**
     * Validates credentials using BCrypt — returns the User entity or null.
     * Called from AuthServiceController on POST /api/auth/login.
     */
    @Override
    public User validateUser(String username, String password) {
        return userRepo.findByUsername(username)
                .filter(u -> passwordEncoder.matches(password, u.getPassword()))
                .orElse(null);
    }

    @Override
    public User updateUser(int id, User updatedUser) {
        User existing = getUserById(id);
        existing.setEmail(updatedUser.getEmail());
        if (updatedUser.getPassword() != null && !updatedUser.getPassword().isBlank()) {
            existing.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
        }
        return userRepo.save(existing);
    }

    @Override
    public User updateUserPartially(int id, Map<String, Object> updates) {
        User existing = getUserById(id);
        updates.forEach((key, value) -> {
            switch (key) {
                case "email"    -> existing.setEmail((String) value);
                case "role"     -> existing.setRole((String) value);
                case "password" -> existing.setPassword(passwordEncoder.encode((String) value));
            }
        });
        return userRepo.save(existing);
    }

    @Override
    public void deleteUser(int id) {
        userRepo.deleteById(id);
    }
}
