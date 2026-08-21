package com.sudhirtiwari.portfolio.service;

import com.sudhirtiwari.portfolio.dto.ContactRequest;
import com.sudhirtiwari.portfolio.entity.ContactMessage;

import java.util.List;

public interface ContactService {
    ContactMessage submit(ContactRequest request);
    List<ContactMessage> getAll();
    ContactMessage markRead(Long id);
    void delete(Long id);
}
