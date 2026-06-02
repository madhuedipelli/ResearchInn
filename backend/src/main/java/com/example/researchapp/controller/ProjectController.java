package com.example.researchapp.controller;

import com.example.researchapp.model.Project;
import com.example.researchapp.model.ProjectApplication;
import com.example.researchapp.repository.ProjectRepository;
import com.example.researchapp.repository.ProjectApplicationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ProjectController {
    private final ProjectRepository projectRepository;
    private final ProjectApplicationRepository applicationRepository;

    @GetMapping
    public ResponseEntity<List<Project>> getPublicProjects() {
        return ResponseEntity.ok(projectRepository.findByIsPublicTrue());
    }

    @PostMapping
    public ResponseEntity<Project> createProject(@RequestBody Project project) {
        return ResponseEntity.ok(projectRepository.save(project));
    }

    @PostMapping("/{projectId}/apply")
    public ResponseEntity<ProjectApplication> applyToProject(@PathVariable Long projectId, @RequestBody ProjectApplication application) {
        Project project = projectRepository.findById(projectId).orElseThrow();
        application.setProject(project);
        application.setStatus("PENDING");
        application.setAppliedAt(LocalDateTime.now());
        return ResponseEntity.ok(applicationRepository.save(application));
    }
}
