package com.voltaura.attendance.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "trust_scores", schema = "attendance_schema")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class TrustScore {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "employee_id", nullable = false)
    private UUID employeeId;

    @Column(nullable = false)
    private BigDecimal score;

    @Column(name = "face_match_score")
    private BigDecimal faceMatchScore;

    @Column(name = "gps_accuracy_score")
    private BigDecimal gpsAccuracyScore;

    @Column(name = "on_time_rate")
    private BigDecimal onTimeRate;

    @Column(name = "consecutive_attendance_days")
    private Integer consecutiveAttendanceDays;

    @Column(name = "calculated_at")
    private Instant calculatedAt;

    @PrePersist
    void prePersist() { this.calculatedAt = Instant.now(); }
}
