package com.voltaura.location.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "spoof_alerts", schema = "location_schema")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class SpoofAlert {

    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "employee_id", nullable = false)
    private UUID employeeId;

    @Column(name = "company_id", nullable = false)
    private UUID companyId;

    @Column(name = "alert_type", nullable = false)
    private String alertType;

    private String description;
    private Double latitude;
    private Double longitude;

    private boolean resolved = false;

    @Column(name = "created_at")
    private Instant createdAt;

    @PrePersist void prePersist() { this.createdAt = Instant.now(); }
}
