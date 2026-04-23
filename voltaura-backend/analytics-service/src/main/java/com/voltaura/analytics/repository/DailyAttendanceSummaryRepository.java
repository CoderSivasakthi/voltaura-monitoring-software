package com.voltaura.analytics.repository;

import com.voltaura.analytics.entity.DailyAttendanceSummary;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DailyAttendanceSummaryRepository extends JpaRepository<DailyAttendanceSummary, UUID> {

    List<DailyAttendanceSummary> findByCompanyIdAndSummaryDateBetweenOrderBySummaryDateDesc(
            UUID companyId, LocalDate from, LocalDate to);

    Optional<DailyAttendanceSummary> findByCompanyIdAndSummaryDateAndDepartment(
            UUID companyId, LocalDate date, String department);

    @Query("""
        SELECT SUM(s.presentCount) as totalPresent,
               SUM(s.totalEmployees) as totalExpected,
               AVG(s.avgTrustScore) as avgTrust
        FROM DailyAttendanceSummary s
        WHERE s.companyId = :companyId AND s.summaryDate = :date
        """)
    Object[] getDashboardKpi(UUID companyId, LocalDate date);
}
