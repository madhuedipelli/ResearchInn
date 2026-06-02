package com.example.researchapp.config;

import com.example.researchapp.model.User;
import com.example.researchapp.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner initData(UserRepository userRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                userRepository.save(User.builder().username("researcher1").email("res1@example.com").role("RESEARCHER").build());
                userRepository.save(User.builder().username("reader1").email("read1@example.com").role("READER").build());
            }
        };
    }
}
