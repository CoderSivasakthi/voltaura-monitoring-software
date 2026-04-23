package com.voltaura.notification.kafka;

import com.voltaura.common.kafka.KafkaTopics;
import com.voltaura.notification.dto.SendNotificationRequest;
import com.voltaura.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.UUID;

@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationEventConsumer {

    private final NotificationService notificationService;

    @KafkaListener(topics = KafkaTopics.ATTENDANCE_EVENTS, groupId = "notification-service")
    public void onAttendanceEvent(ConsumerRecord<String, Map<String, Object>> record) {
        try {
            Map<String, Object> event = record.value();
            String eventType = (String) event.get("eventType");

            if ("attendance.checkedin".equals(eventType)) {
                Map<String, Object> payload = (Map<String, Object>) event.get("payload");
                String employeeId = payload.get("employeeId").toString();
                String companyId = payload.get("companyId").toString();

                log.info("Sending check-in confirmation to employee {}", employeeId);
                notificationService.send(new SendNotificationRequest(
                        UUID.fromString(companyId),
                        "EMPLOYEE_LIST",
                        null,
                        null,
                        "PUSH",
                        null,
                        "✅ Your attendance has been recorded successfully."
                ));
            }
        } catch (Exception e) {
            log.error("Failed to process attendance event: {}", e.getMessage());
        }
    }

    @KafkaListener(topics = KafkaTopics.FRAUD_EVENTS, groupId = "notification-service")
    public void onFraudEvent(ConsumerRecord<String, Map<String, Object>> record) {
        try {
            Map<String, Object> event = record.value();
            String eventType = (String) event.get("eventType");

            if ("spoof.detected".equals(eventType) || eventType.startsWith("fraud.")) {
                Map<String, Object> payload = (Map<String, Object>) event.get("payload");
                String employeeId = payload.get("employeeId").toString();

                log.warn("FRAUD ALERT — notifying HR for employee {}", employeeId);
                notificationService.send(new SendNotificationRequest(
                        UUID.randomUUID(), // Would be resolved from employee lookup
                        "ALL",
                        null,
                        null,
                        "EMAIL",
                        "⚠️ VoltAura Fraud Alert",
                        "A fraud/spoof event has been detected for employee ID: " + employeeId
                ));
            }
        } catch (Exception e) {
            log.error("Failed to process fraud event: {}", e.getMessage());
        }
    }
}
