package com.sudhirtiwari.portfolio.service.impl;

import com.sudhirtiwari.portfolio.dto.ContactRequest;
import com.sudhirtiwari.portfolio.entity.ContactMessage;
import com.sudhirtiwari.portfolio.exception.ResourceNotFoundException;
import com.sudhirtiwari.portfolio.repository.ContactMessageRepository;
import com.sudhirtiwari.portfolio.service.ContactService;
import com.sudhirtiwari.portfolio.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContactServiceImpl implements ContactService {

    private final ContactMessageRepository contactMessageRepository;
    private final EmailService emailService;

    @Override
    public ContactMessage submit(ContactRequest request) {
        ContactMessage msg = new ContactMessage();
        msg.setName(request.getName());
        msg.setEmail(request.getEmail());
        msg.setSubject(request.getSubject());
        msg.setMessage(request.getMessage());
        msg.setStatus(ContactMessage.Status.UNREAD);

        ContactMessage saved = contactMessageRepository.save(msg);

        // Persist first, then notify — a mail outage should never block the API response.
        emailService.sendContactNotification(
                request.getName(), request.getEmail(), request.getSubject(), request.getMessage());

        return saved;
    }

    @Override
    public List<ContactMessage> getAll() {
        return contactMessageRepository.findAllByOrderByCreatedAtDesc();
    }

    @Override
    public ContactMessage markRead(Long id) {
        ContactMessage msg = contactMessageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message not found with id: " + id));
        msg.setStatus(ContactMessage.Status.READ);
        return contactMessageRepository.save(msg);
    }

    @Override
    public void delete(Long id) {
        ContactMessage msg = contactMessageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message not found with id: " + id));
        contactMessageRepository.delete(msg);
    }
}
