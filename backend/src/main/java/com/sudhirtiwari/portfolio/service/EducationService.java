package com.sudhirtiwari.portfolio.service;

import com.sudhirtiwari.portfolio.entity.Education;

import java.util.List;

public interface EducationService {
    List<Education> getAll();
    Education getById(Long id);
    Education create(Education education);
    Education update(Long id, Education education);
    void delete(Long id);
}
