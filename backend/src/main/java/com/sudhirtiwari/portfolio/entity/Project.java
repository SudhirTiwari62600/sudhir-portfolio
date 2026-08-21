package com.sudhirtiwari.portfolio.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "project")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "problem_solved", columnDefinition = "TEXT")
    private String problemSolved;

    /** Comma-separated technology list, e.g. "React.js,Java,Spring Boot,MySQL" */
    @Column(columnDefinition = "TEXT")
    private String technologies;

    @Column(name = "github_url", length = 500)
    private String githubUrl;

    /** Nullable — the frontend hides the Live Demo button when this is null/empty. */
    @Column(name = "live_demo_url", length = 500)
    private String liveDemoUrl;

    @Column(name = "display_order")
    private Integer displayOrder;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
