package com.example.researchapp.repository;

import com.example.researchapp.model.Project;
import com.example.researchapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByIsPublicTrue();
    List<Project> findByOwner(User owner);
}
