package com.sudhirtiwari.portfolio.controller;

import com.sudhirtiwari.portfolio.dto.ContactRequest;
import com.sudhirtiwari.portfolio.dto.ContactResponse;
import com.sudhirtiwari.portfolio.entity.ContactMessage;
import com.sudhirtiwari.portfolio.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    // Public — the contact form submits here
    @PostMapping
    public ResponseEntity<ContactResponse> submit(@Valid @RequestBody ContactRequest request) {
        contactService.submit(request);
        return ResponseEntity.ok(new ContactResponse(true, "Your message has been sent successfully."));
    }

    // Admin
    @GetMapping
    public ResponseEntity<List<ContactMessage>> getAll() {
        return ResponseEntity.ok(contactService.getAll());
    }

    // Admin
    @PatchMapping("/{id}/read")
    public ResponseEntity<ContactMessage> markRead(@PathVariable Long id) {
        return ResponseEntity.ok(contactService.markRead(id));
    }

    // Admin
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        contactService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
