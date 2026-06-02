package com.example.researchapp.model;

import jakarta.persistence.*;
import lombok.*;
import java.util.HashSet;
import java.util.Set;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String problemStatement;

    private String industry;
    private String requiredSkills;

    private Boolean isPublic;

    @ManyToOne
    private User owner;

    @ManyToMany
    private Set<ResearchReport> relatedReports = new HashSet<>();
}
