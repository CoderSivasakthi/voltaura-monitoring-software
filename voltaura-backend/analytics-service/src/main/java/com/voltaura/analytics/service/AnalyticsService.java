package com.voltaura.analytics.service;

import com.voltaura.analytics.dto.DashboardKpiResponse;
import com.voltaura.analytics.entity.DailyAttendanceSummary;
import com.voltaura.analytics.repository.DailyAttendanceSummaryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class AnalyticsService {

    private final DailyAttendanceSummaryRepository summaryRepo;

    @Cacheable(value = "dashboard-kpi", key = "#companyId + '-' + #date")
    public DashboardKpiResponse getDashboardKpi(UUID companyId, LocalDate date) {
        List<DailyAttendanceSummary> summaries =
                summaryRepo.findByCompanyIdAndSummaryDateBetweenOrderBySummaryDateDesc(
                        companyId, date, date);

        int total = summaries.stream().mapToInt(DailyAttendanceSummary::getTotalEmployees).sum();
        int present = summaries.stream().mapToInt(DailyAttendanceSummary::getPresentCount).sum();
        int late = summaries.stream().mapToInt(DailyAttendanceSummary::getLateCount).sum();
        int absent = total - present;

        BigDecimal avgTrust = summaries.stream()
                .filter(s -> s.getAvgTrustScore() != null)
                .map(DailyAttendanceSummary::getAvgTrustScore)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        if (!summaries.isEmpty()) avgTrust = avgTrust.divide(BigDecimal.valueOf(summaries.size()), 2, RoundingMode.HALF_UP);

        double attendanceRate = total > 0 ? (double) present / total * 100 : 0;

        return new DashboardKpiResponse(companyId, date, total, present, absent, late, avgTrust,
                BigDecimal.valueOf(attendanceRate).setScale(1, RoundingMode.HALF_UP).doubleValue());
    }

    @Cacheable(value = "attendance-rate", key = "#companyId + '-' + #from + '-' + #to")
    public List<DailyAttendanceSummary> getAttendanceRate(UUID companyId, LocalDate from, LocalDate to) {
        return summaryRepo.findByCompanyIdAndSummaryDateBetweenOrderBySummaryDateDesc(companyId, from, to);
    }
}