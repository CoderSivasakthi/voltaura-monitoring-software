package com.voltaura.fraud.kafka;

import com.voltaura.common.kafka.KafkaEvent;
import com.voltaura.common.kafka.KafkaTopics;
import com.voltaura.fraud.entity.FraudIncident;
import com.voltaura.fraud.repository.FraudIncidentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.kafka.clients.consumer.ConsumerRecord;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.UUID;

@Component
@RequiredArgsConstructor
@Slf4j
public class FraudEventConsumer {

    private final FraudIncidentRepository incidentRepo;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    @KafkaListener(topics = KafkaTopics.LOCATION_EVENTS, groupId = "anti-fraud-engine")
    public void onLocationEvent(ConsumerRecord<String, Map<String, Object>> record) {
        try {
            Map<String, Object> event = record.value();
            String eventType = (String) event.get("eventType");
            Map<String, Object> payload = (Map<String, Object>) event.get("payload");

            if ("spoof.detected".equals(eventType)) {
                UUID employeeId = UUID.fromString(payload.get("employeeId").toString());
                String reason = payload.getOrDefault("reason", "UNKNOWN").toString();

                // Determine severity
                String severity = switch (reason) {
                    case "MOCK_LOCATION_FLAG", "SPEED_IMPOSSIBILITY" -> "HIGH";
                    case "LOW_GPS_ACCURACY" -> "LOW";
                    default -> "MEDIUM";
                };

                FraudIncident incident = FraudIncident.builder()
                        .employeeId(employeeId)
                        .companyId(UUID.fromString(payload.getOrDefault("companyId", UUID.randomUUID()).toString()))
                        .incidentType("GPS_SPOOF_" + reason)
                        .severity(severity)
                        .description("Automatic detection: " + reason)
                        .status("OPEN")
                        .build();

                incidentRepo.save(incident);

                // Re-broadcast as a fraud alert for notification-service
                kafkaTemplate.send(KafkaTopics.FRAUD_EVENTS,
                        KafkaEvent.of("fraud.alert.raised",
                                Map.of("employeeId", employeeId, "incidentId", incident.getId(),
                                        "severity", severity, "type", incident.getIncidentType()),
                                event.getOrDefault("correlationId", UUID.randomUUID()).toString()));

                log.warn("[FRAUD] Incident created: {} for employee {} — severity {}", reason, employeeId, severity);
            }
        } catch (Exception e) {
            log.error("Fraud consumer error: {}", e.getMessage());
        }
    }
}
