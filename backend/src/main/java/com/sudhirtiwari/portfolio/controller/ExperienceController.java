package com.sudhirtiwari.portfolio.controller;

import com.sudhirtiwari.portfolio.entity.Experience;
import com.sudhirtiwari.portfolio.service.ExperienceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experience")
@RequiredArgsConstructor
public class ExperienceController {

    private final ExperienceService experienceService;

    // Public
    @GetMapping
    public ResponseEntity<List<Experience>> getAll() {
        return ResponseEntity.ok(experienceService.getAll());
    }

    // Admin
    @PostMapping
    public ResponseEntity<Experience> create(@Valid @RequestBody Experience experience) {
        return ResponseEntity.ok(experienceService.create(experience));
    }

    // Admin
    @PutMapping("/{id}")
    public ResponseEntity<Experience> update(@PathVariable Long id, @Valid @RequestBody Experience experience) {
        return ResponseEntity.ok(experienceService.update(id, experience));
    }

    // Admin
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        experienceService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
