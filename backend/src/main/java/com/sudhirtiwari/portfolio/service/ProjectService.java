package com.sudhirtiwari.portfolio.service;

import com.sudhirtiwari.portfolio.entity.Project;

import java.util.List;

public interface ProjectService {
    List<Project> getAll();
    Project getById(Long id);
    Project create(Project project);
    Project update(Long id, Project project);
    void delete(Long id);
}
