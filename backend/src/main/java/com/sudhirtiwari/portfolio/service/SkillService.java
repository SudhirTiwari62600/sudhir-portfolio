package com.sudhirtiwari.portfolio.service;

import com.sudhirtiwari.portfolio.entity.Skill;

import java.util.List;

public interface SkillService {
    List<Skill> getAll();
    Skill getById(Long id);
    Skill create(Skill skill);
    Skill update(Long id, Skill skill);
    void delete(Long id);
}
