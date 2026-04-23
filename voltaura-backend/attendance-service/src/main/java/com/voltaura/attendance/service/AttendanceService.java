package com.voltaura.attendance.service;

import com.voltaura.attendance.dto.*;
import com.voltaura.attendance.entity.AttendanceRecord;
import com.voltaura.attendance.entity.TrustScore;
import com.voltaura.attendance.repository.AttendanceRepository;
import com.voltaura.attendance.repository.TrustScoreRepository;
import com.voltaura.common.exception.ResourceNotFoundException;
import com.voltaura.common.kafka.KafkaEvent;
import com.voltaura.common.kafka.KafkaTopics;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.*;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class AttendanceService {

    private final AttendanceRepository attendanceRepo;
    private final TrustScoreRepository trustScoreRepo;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    @Transactional
    public AttendanceRecord checkIn(CheckInRequest request, UUID employeeId, UUID companyId) {
        // Idempotency: ensure no open session
        attendanceRepo.findOpenSession(employeeId).ifPresent(existing -> {
            throw new IllegalStateException("Employee already has an open check-in session");
        });

        // Determine if late (default 9:00 AM with 15 min grace)
        LocalTime checkInLocalTime = LocalTime.ofInstant(Instant.now(), ZoneId.systemDefault());
        boolean isLate = checkInLocalTime.isAfter(LocalTime.of(9, 15));

        AttendanceRecord record = AttendanceRecord.builder()
                .employeeId(employeeId)
                .companyId(companyId)
                .checkInTime(Instant.now())
                .status("PRESENT")
                .late(isLate)
                .checkInLatitude(request.latitude())
                .checkInLongitude(request.longitude())
                .trustScoreSnapshot(getCurrentTrustScore(employeeId))
                .build();

        record = attendanceRepo.save(record);
        kafkaTemplate.send(KafkaTopics.ATTENDANCE_EVENTS,
                KafkaEvent.of("attendance.checkedin",
                        Map.of("employeeId", employeeId, "recordId", record.getId(),
                                "isLate", isLate, "companyId", companyId),
                        UUID.randomUUID().toString()));
        return record;
    }

    @Transactional
    public AttendanceRecord checkOut(UUID employeeId) {
        AttendanceRecord record = attendanceRepo.findOpenSession(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("No active check-in session found"));

        Instant checkOut = Instant.now();
        int durationMinutes = (int) Duration.between(record.getCheckInTime(), checkOut).toMinutes();

        record.setCheckOutTime(checkOut);
        record.setDurationMinutes(durationMinutes);
        record.setStatus("COMPLETED");
        record = attendanceRepo.save(record);

        // Recalculate trust score after checkout
        recalculateTrustScore(employeeId);

        kafkaTemplate.send(KafkaTopics.ATTENDANCE_EVENTS,
                KafkaEvent.of("attendance.checkedout",
                        Map.of("employeeId", employeeId, "duration", durationMinutes),
                        UUID.randomUUID().toString()));
        return record;
    }

    public Page<AttendanceRecord> getHistory(UUID employeeId, Instant from, Instant to, Pageable pageable) {
        return attendanceRepo.findHistory(employeeId, from, to, pageable);
    }

    public TrustScore getTrustScore(UUID employeeId) {
        return trustScoreRepo.findTopByEmployeeIdOrderByCalculatedAtDesc(employeeId)
                .orElseThrow(() -> new ResourceNotFoundException("Trust score not yet calculated for employee " + employeeId));
    }

    @Transactional
    public AttendanceRecord flagRecord(UUID recordId, String reason) {
        AttendanceRecord record = attendanceRepo.findById(recordId)
                .orElseThrow(() -> new ResourceNotFoundException("AttendanceRecord", recordId));
        record.setFlagged(true);
        record.setFlagReason(reason);
        return attendanceRepo.save(record);
    }

    private Double getCurrentTrustScore(UUID employeeId) {
        return trustScoreRepo.findTopByEmployeeIdOrderByCalculatedAtDesc(employeeId)
                .map(ts -> ts.getScore().doubleValue())
                .orElse(100.0);
    }

    private void recalculateTrustScore(UUID employeeId) {
        long totalRecords = attendanceRepo.countByEmployeeId(employeeId);
        long lateRecords = attendanceRepo.countByEmployeeIdAndLateTrue(employeeId);

        BigDecimal onTimeRate = totalRecords > 0
                ? BigDecimal.valueOf(100.0 - ((double) lateRecords / totalRecords * 100)).setScale(2, RoundingMode.HALF_UP)
                : BigDecimal.valueOf(100.0);

        // Composite score (simplified: can be enhanced with face/location scores from Kafka events)
        BigDecimal compositeScore = onTimeRate
                .multiply(BigDecimal.valueOf(0.4))
                .add(BigDecimal.valueOf(80).multiply(BigDecimal.valueOf(0.3))) // placeholder gps score
                .add(BigDecimal.valueOf(90).multiply(BigDecimal.valueOf(0.3))); // placeholder face score

        TrustScore ts = TrustScore.builder()
                .employeeId(employeeId)
                .score(compositeScore.setScale(2, RoundingMode.HALF_UP))
                .onTimeRate(onTimeRate)
                .gpsAccuracyScore(BigDecimal.valueOf(80))
                .faceMatchScore(BigDecimal.valueOf(90))
                .build();

        trustScoreRepo.save(ts);
        kafkaTemplate.send(KafkaTopics.TRUST_SCORE_UPDATES,
                KafkaEvent.of("trust.score.updated",
                        Map.of("employeeId", employeeId, "score", compositeScore),
                        UUID.randomUUID().toString()));
    }
}
