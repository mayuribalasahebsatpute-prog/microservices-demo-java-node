package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

@Service
public class UserService {

@Autowired
private UserRepository userrepository;

public User getUserById(int id) 
{
    return userrepository.findById(id)
    		.orElseThrow(() -> new RuntimeException("User not found"));
}




}
