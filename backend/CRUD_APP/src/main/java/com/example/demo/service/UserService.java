package com.example.demo.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

@Service
public class UserService {
	@Autowired
	private UserRepository userRepository;
	
	public User saveUser(User user) {
		return userRepository.save(user);
	}
	public List<User> getAll(){
		return userRepository.findAll();
	}
	public User updateUser(User user) {
		User u=new User();
		u.setUserId(user.getUserId());
		u.setEmail(user.getEmail());
		u.setUsername(user.getUsername());
		return userRepository.save(u);
	}
	public String deleteUser(int userId)
	{
		if(userRepository.existsById(userId)) {
			
			userRepository.deleteById(userId);
			return "Delete Successful";
		}
		else {
			return "Deletion Failed. User Doesn't exist";
		}
	}

}
