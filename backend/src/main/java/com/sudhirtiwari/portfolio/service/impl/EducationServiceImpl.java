package com.sudhirtiwari.portfolio.service.impl;

import com.sudhirtiwari.portfolio.entity.Education;
import com.sudhirtiwari.portfolio.exception.ResourceNotFoundException;
import com.sudhirtiwari.portfolio.repository.EducationRepository;
import com.sudhirtiwari.portfolio.service.EducationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EducationServiceImpl implements EducationService {

    private final EducationRepository educationRepository;

    @Override
    public List<Education> getAll() {
        return educationRepository.findAllByOrderByDisplayOrderAsc();
    }

    @Override
    public Education getById(Long id) {
        return educationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Education not found with id: " + id));
    }

    @Override
    public Education create(Education education) {
        return educationRepository.save(education);
    }

    @Override
    public Education update(Long id, Education education) {
        Education existing = getById(id);
        existing.setDegree(education.getDegree());
        existing.setBranch(education.getBranch());
        existing.setInstitution(education.getInstitution());
        existing.setUniversity(education.getUniversity());
        existing.setStartDate(education.getStartDate());
        existing.setEndDate(education.getEndDate());
        existing.setCgpa(education.getCgpa());
        existing.setDisplayOrder(education.getDisplayOrder());
        return educationRepository.save(existing);
    }

    @Override
    public void delete(Long id) {
        Education existing = getById(id);
        educationRepository.delete(existing);
    }
}
