package com.sudhirtiwari.portfolio.service.impl;

import com.sudhirtiwari.portfolio.entity.Project;
import com.sudhirtiwari.portfolio.exception.ResourceNotFoundException;
import com.sudhirtiwari.portfolio.repository.ProjectRepository;
import com.sudhirtiwari.portfolio.service.ProjectService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;

    @Override
    public List<Project> getAll() {
        return projectRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Override
    public Project getById(Long id) {
        return projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
    }

    @Override
    public Project create(Project project) {
        return projectRepository.save(project);
    }

    @Override
    public Project update(Long id, Project project) {
        Project existing = getById(id);
        existing.setName(project.getName());
        existing.setDescription(project.getDescription());
        existing.setProblemSolved(project.getProblemSolved());
        existing.setTechnologies(project.getTechnologies());
        existing.setGithubUrl(project.getGithubUrl());
        existing.setLiveDemoUrl(project.getLiveDemoUrl());
        existing.setDisplayOrder(project.getDisplayOrder());
        return projectRepository.save(existing);
    }

    @Override
    public void delete(Long id) {
        Project existing = getById(id);
        projectRepository.delete(existing);
    }
}
