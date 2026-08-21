package com.sudhirtiwari.portfolio.config;

import com.sudhirtiwari.portfolio.entity.Admin;
import com.sudhirtiwari.portfolio.repository.AdminRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Creates the initial admin account on application startup if one does not
 * already exist. Credentials are read from environment variables
 * (ADMIN_EMAIL / ADMIN_PASSWORD) — never hardcoded, never committed.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class AdminBootstrap implements CommandLineRunner {

    private final AdminRepository adminRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    @Override
    public void run(String... args) {
        if (adminRepository.findByEmail(adminEmail).isPresent()) {
            return;
        }

        Admin admin = new Admin();
        admin.setEmail(adminEmail);
        admin.setPassword(passwordEncoder.encode(adminPassword));
        adminRepository.save(admin);

        log.info("Created initial admin account for {}. " +
                "Set ADMIN_EMAIL and ADMIN_PASSWORD env vars to control these credentials.", adminEmail);
    }
}
