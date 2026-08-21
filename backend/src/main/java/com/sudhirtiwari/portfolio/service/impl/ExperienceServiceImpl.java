package com.sudhirtiwari.portfolio.service.impl;

import com.sudhirtiwari.portfolio.entity.Experience;
import com.sudhirtiwari.portfolio.exception.ResourceNotFoundException;
import com.sudhirtiwari.portfolio.repository.ExperienceRepository;
import com.sudhirtiwari.portfolio.service.ExperienceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExperienceServiceImpl implements ExperienceService {

    private final ExperienceRepository experienceRepository;

    @Override
    public List<Experience> getAll() {
        return experienceRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Override
    public Experience getById(Long id) {
        return experienceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience not found with id: " + id));
    }

    @Override
    public Experience create(Experience experience) {
        return experienceRepository.save(experience);
    }

    @Override
    public Experience update(Long id, Experience experience) {
        Experience existing = getById(id);
        existing.setType(experience.getType());
        existing.setCompany(experience.getCompany());
        existing.setRole(experience.getRole());
        existing.setDescription(experience.getDescription());
        existing.setStartDate(experience.getStartDate());
        existing.setEndDate(experience.getEndDate());
        existing.setIsCurrent(experience.getIsCurrent());
        existing.setDisplayOrder(experience.getDisplayOrder());
        return experienceRepository.save(existing);
    }

    @Override
    public void delete(Long id) {
        Experience existing = getById(id);
        experienceRepository.delete(existing);
    }
}
