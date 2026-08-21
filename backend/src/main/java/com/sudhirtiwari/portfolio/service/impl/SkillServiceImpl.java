package com.sudhirtiwari.portfolio.service.impl;

import com.sudhirtiwari.portfolio.entity.Skill;
import com.sudhirtiwari.portfolio.exception.ResourceNotFoundException;
import com.sudhirtiwari.portfolio.repository.SkillRepository;
import com.sudhirtiwari.portfolio.service.SkillService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SkillServiceImpl implements SkillService {

    private final SkillRepository skillRepository;

    @Override
    public List<Skill> getAll() {
        return skillRepository.findAllByOrderByCategoryAscDisplayOrderAsc();
    }

    @Override
    public Skill getById(Long id) {
        return skillRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill not found with id: " + id));
    }

    @Override
    public Skill create(Skill skill) {
        return skillRepository.save(skill);
    }

    @Override
    public Skill update(Long id, Skill skill) {
        Skill existing = getById(id);
        existing.setCategory(skill.getCategory());
        existing.setName(skill.getName());
        existing.setDisplayOrder(skill.getDisplayOrder());
        return skillRepository.save(existing);
    }

    @Override
    public void delete(Long id) {
        Skill existing = getById(id);
        skillRepository.delete(existing);
    }
}
