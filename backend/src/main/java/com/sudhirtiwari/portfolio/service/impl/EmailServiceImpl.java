package com.sudhirtiwari.portfolio.service.impl;

import com.sudhirtiwari.portfolio.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.mail.notify-to}")
    private String notifyTo;

    @Value("${spring.mail.username:}")
    private String fromAddress;

    /**
     * Sends a notification email when a new contact form message arrives.
     * Failures are logged but never thrown — the contact message is already
     * persisted to MySQL before this runs, so a mail outage must not fail the API call.
     */
    @Override
    public void sendContactNotification(String senderName, String senderEmail, String subject, String message) {
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setTo(notifyTo);
            if (fromAddress != null && !fromAddress.isBlank()) {
                mail.setFrom(fromAddress);
            }
            mail.setSubject("Portfolio Contact: " + subject);
            mail.setText(
                    "New message from the portfolio contact form:\n\n" +
                            "Name: " + senderName + "\n" +
                            "Email: " + senderEmail + "\n" +
                            "Subject: " + subject + "\n\n" +
                            "Message:\n" + message
            );
            mailSender.send(mail);
        } catch (Exception ex) {
            log.warn("Failed to send contact notification email: {}", ex.getMessage());
        }
    }
}
