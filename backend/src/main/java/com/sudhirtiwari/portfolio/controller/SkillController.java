package com.sudhirtiwari.portfolio.controller;

import com.sudhirtiwari.portfolio.entity.Skill;
import com.sudhirtiwari.portfolio.service.SkillService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/skills")
@RequiredArgsConstructor
public class SkillController {

    private final SkillService skillService;

    // Public
    @GetMapping
    public ResponseEntity<List<Skill>> getAll() {
        return ResponseEntity.ok(skillService.getAll());
    }

    // Admin
    @PostMapping
    public ResponseEntity<Skill> create(@Valid @RequestBody Skill skill) {
        return ResponseEntity.ok(skillService.create(skill));
    }

    // Admin
    @PutMapping("/{id}")
    public ResponseEntity<Skill> update(@PathVariable Long id, @Valid @RequestBody Skill skill) {
        return ResponseEntity.ok(skillService.update(id, skill));
    }

    // Admin
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        skillService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
