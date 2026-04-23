package com.voltaura.analytics.kafka;

import com.voltaura.analytics.entity.DailyAttendanceSummary;
import com.voltaura.analytics.repository.DailyAttendanceSummaryRepository;
import com.voltaura.common.kafka.KafkaTopics;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Component
@RequiredArgsConstructor
@Slf4j
public class AnalyticsEventConsumer {

    private final DailyAttendanceSummaryRepository summaryRepo;

    @KafkaListener(topics = KafkaTopics.ATTENDANCE_EVENTS, groupId = "analytics-service")
    public void onAttendanceEvent(ConsumerRecord<String, Map<String, Object>> record) {
        try {
            Map<String, Object> event = record.value();
            String eventType = (String) event.get("eventType");
            Map<String, Object> payload = (Map<String, Object>) event.get("payload");

            if ("attendance.checkedin".equals(eventType)) {
                UUID companyId = UUID.fromString(payload.get("companyId").toString());
                LocalDate today = LocalDate.now();

                Optional<DailyAttendanceSummary> existing =
                        summaryRepo.findByCompanyIdAndSummaryDateAndDepartment(companyId, today, null);

                DailyAttendanceSummary summary = existing.orElseGet(() ->
                        DailyAttendanceSummary.builder()
                                .companyId(companyId)
                                .summaryDate(today)
                                .build());

                summary.setPresentCount(summary.getPresentCount() + 1);
                summary.setTotalEmployees(Math.max(summary.getTotalEmployees(), summary.getPresentCount()));

                boolean isLate = Boolean.TRUE.equals(payload.get("isLate"));
                if (isLate) summary.setLateCount(summary.getLateCount() + 1);

                summaryRepo.save(summary);
                log.debug("Updated daily summary for company {} on {}", companyId, today);
            }
        } catch (Exception e) {
            log.error("Analytics consumer error: {}", e.getMessage());
        }
    }
}
