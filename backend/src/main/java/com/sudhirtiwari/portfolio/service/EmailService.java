package com.sudhirtiwari.portfolio.service;

public interface EmailService {
    void sendContactNotification(String senderName, String senderEmail, String subject, String message);
}
