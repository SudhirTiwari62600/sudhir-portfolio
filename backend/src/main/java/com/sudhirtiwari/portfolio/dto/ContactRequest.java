package com.sudhirtiwari.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ContactRequest {

    @NotBlank(message = "Name is required")
    @Size(max = 150, message = "Name is too long")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Enter a valid email address")
    private String email;

    @NotBlank(message = "Subject is required")
    @Size(max = 250, message = "Subject is too long")
    private String subject;

    @NotBlank(message = "Message is required")
    @Size(min = 10, message = "Message should be at least 10 characters")
    private String message;
}
