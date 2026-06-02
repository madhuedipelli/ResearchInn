package com.example.researchapp.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProjectApplication {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Project project;

    @ManyToOne
    private User applicant;

    private String status; // PENDING, ACCEPTED, REJECTED

    @Column(columnDefinition = "TEXT")
    private String motivation;

    private LocalDateTime appliedAt;
}
