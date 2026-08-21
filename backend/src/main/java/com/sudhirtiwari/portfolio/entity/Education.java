package com.sudhirtiwari.portfolio.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "education")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Education {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String degree;

    @Column(length = 200)
    private String branch;

    @Column(nullable = false, length = 250)
    private String institution;

    @Column(length = 250)
    private String university;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(precision = 3, scale = 2)
    private BigDecimal cgpa;

    @Column(name = "display_order")
    private Integer displayOrder;
}
