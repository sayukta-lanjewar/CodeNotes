package com.example.snippet.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.snippet.Model.User;

public interface UserRepository extends JpaRepository<User, Long>{
   Optional<User> findByEmail(String email);
}
