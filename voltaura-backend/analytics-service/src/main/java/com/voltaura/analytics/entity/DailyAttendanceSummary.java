package com.voltaura.analytics.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "daily_attendance_summaries", schema = "analytics_schema")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class DailyAttendanceSummary {

    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "company_id", nullable = false)
    private UUID companyId;

    @Column(name = "summary_date", nullable = false)
    private LocalDate summaryDate;

    private String department;

    @Column(name = "total_employees")
    private int totalEmployees;

    @Column(name = "present_count")
    private int presentCount;

    @Column(name = "late_count")
    private int lateCount;

    @Column(name = "absent_count")
    private int absentCount;

    @Column(name = "avg_trust_score")
    private BigDecimal avgTrustScore;

    @Column(name = "created_at")
    private Instant createdAt;

    @PrePersist void prePersist() { this.createdAt = Instant.now(); }
}
