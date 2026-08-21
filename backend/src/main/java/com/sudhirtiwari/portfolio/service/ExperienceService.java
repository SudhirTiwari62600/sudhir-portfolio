package com.sudhirtiwari.portfolio.service;

import com.sudhirtiwari.portfolio.entity.Experience;

import java.util.List;

public interface ExperienceService {
    List<Experience> getAll();
    Experience getById(Long id);
    Experience create(Experience experience);
    Experience update(Long id, Experience experience);
    void delete(Long id);
}
