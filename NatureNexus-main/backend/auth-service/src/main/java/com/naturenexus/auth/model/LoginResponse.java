package com.naturenexus.auth.model;

public class LoginResponse {
    private String username;
    private String email;
    private String role;
    private String token;        // JWT access token
    private long expiresIn;     // ms until token expires

    public LoginResponse() {}

    public LoginResponse(String username, String email, String role, String token, long expiresIn) {
        this.username = username;
        this.email = email;
        this.role = role;
        this.token = token;
        this.expiresIn = expiresIn;
    }

    // ── Getters & Setters ──────────────────────────────────────────────────────

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public long getExpiresIn() { return expiresIn; }
    public void setExpiresIn(long expiresIn) { this.expiresIn = expiresIn; }
}
