package com.naturenexus.auth.controller;

import com.naturenexus.auth.config.JwtUtil;
import com.naturenexus.auth.model.LoginRequest;
import com.naturenexus.auth.model.LoginResponse;
import com.naturenexus.auth.model.User;
import com.naturenexus.auth.model.UserResponse;
import com.naturenexus.auth.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthServiceController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @Value("${jwt.expiration-ms:86400000}")
    private long jwtExpirationMs;

    // ── READ ─────────────────────────────────────────────────────────────────

    @GetMapping("/user")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/user/{id}")
    public ResponseEntity<User> getUserById(@PathVariable int id) {
        try {
            return ResponseEntity.ok(userService.getUserById(id));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // ── REGISTER ─────────────────────────────────────────────────────────────

    @PostMapping("/signup")
    public ResponseEntity<?> createUser(@RequestBody User user) {
        try {
            User saved = userService.createUser(user);
            String token = jwtUtil.generateToken(saved.getUsername(), saved.getRole());
            UserResponse response = new UserResponse(saved.getUsername(), saved.getEmail(), saved.getRole(), token, jwtExpirationMs);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ── LOGIN (returns JWT) ───────────────────────────────────────────────────

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        User user = userService.validateUser(request.getUsername(), request.getPassword());

        if (user != null) {
            String token = jwtUtil.generateToken(user.getUsername(), user.getRole());
            LoginResponse response = new LoginResponse(
                    user.getUsername(),
                    user.getEmail(),
                    user.getRole(),
                    token,
                    jwtExpirationMs
            );
            return ResponseEntity.ok(response);
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", "Invalid username or password"));
    }

    // ── TOKEN VALIDATE (called by API Gateway) ────────────────────────────────

    @GetMapping("/validate")
    public ResponseEntity<?> validateToken(@RequestParam String token) {
        if (jwtUtil.isTokenValid(token)) {
            return ResponseEntity.ok(Map.of(
                    "valid", true,
                    "username", jwtUtil.extractUsername(token),
                    "role", jwtUtil.extractRole(token)
            ));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("valid", false, "error", "Token is invalid or expired"));
    }

    // ── UPDATE ────────────────────────────────────────────────────────────────

    @PutMapping("/user/{id}")
    public ResponseEntity<User> updateUser(@PathVariable int id, @RequestBody User updatedUser) {
        try {
            return ResponseEntity.ok(userService.updateUser(id, updatedUser));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/user/{id}")
    public ResponseEntity<User> patchUser(@PathVariable int id, @RequestBody Map<String, Object> updates) {
        try {
            return ResponseEntity.ok(userService.updateUserPartially(id, updates));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // ── DELETE ────────────────────────────────────────────────────────────────

    @DeleteMapping("/user/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable int id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
}
