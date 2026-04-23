package com.voltaura.notification.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "notification_preferences", schema = "notification_schema")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class NotificationPreference {

    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "employee_id", unique = true, nullable = false)
    private UUID employeeId;

    @Column(name = "push_enabled")
    private boolean pushEnabled = true;

    @Column(name = "sms_enabled")
    private boolean smsEnabled = false;

    @Column(name = "email_enabled")
    private boolean emailEnabled = true;

    @Column(name = "device_token")
    private String deviceToken;

    @Column(name = "updated_at")
    private Instant updatedAt;

    @PreUpdate void preUpdate() { updatedAt = Instant.now(); }
    @PrePersist void prePersist() { updatedAt = Instant.now(); }
}
