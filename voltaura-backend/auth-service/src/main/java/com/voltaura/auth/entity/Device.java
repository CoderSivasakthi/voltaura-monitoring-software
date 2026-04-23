package com.voltaura.auth.entity;

import com.voltaura.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "devices", schema = "auth_schema")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class Device extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    @Column(name = "device_fingerprint", unique = true, nullable = false)
    private String deviceFingerprint;

    @Column(name = "device_name")
    private String deviceName;

    @Column(name = "device_os")
    private String deviceOs;

    @Column(name = "app_version")
    private String appVersion;

    @Column(name = "is_trusted")
    private boolean trusted = false;
}
