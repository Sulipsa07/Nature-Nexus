package com.naturenexus.auth.service;

import java.util.List;
import java.util.Map;

import com.naturenexus.auth.model.User;

// Define User Service interface
public interface UserService {
	List<User> getAllUsers();
	User getUserById(int id);
	User createUser(User user);
	User validateUser(String username, String password);
	User updateUser(int id, User updatedUser);
	User updateUserPartially(int id, Map<String, Object> updates);
	void deleteUser(int id);
}
