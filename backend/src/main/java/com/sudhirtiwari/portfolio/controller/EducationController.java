package com.sudhirtiwari.portfolio.controller;

import com.sudhirtiwari.portfolio.entity.Education;
import com.sudhirtiwari.portfolio.service.EducationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/education")
@RequiredArgsConstructor
public class EducationController {

    private final EducationService educationService;

    // Public
    @GetMapping
    public ResponseEntity<List<Education>> getAll() {
        return ResponseEntity.ok(educationService.getAll());
    }

    // Admin
    @PostMapping
    public ResponseEntity<Education> create(@Valid @RequestBody Education education) {
        return ResponseEntity.ok(educationService.create(education));
    }

    // Admin
    @PutMapping("/{id}")
    public ResponseEntity<Education> update(@PathVariable Long id, @Valid @RequestBody Education education) {
        return ResponseEntity.ok(educationService.update(id, education));
    }

    // Admin
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        educationService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
