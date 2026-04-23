package com.voltaura.location.service;

import com.voltaura.common.exception.FraudDetectedException;
import com.voltaura.common.kafka.KafkaEvent;
import com.voltaura.common.kafka.KafkaTopics;
import com.voltaura.location.dto.*;
import com.voltaura.location.entity.*;
import com.voltaura.location.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.concurrent.atomic.AtomicReference;

@Service
@RequiredArgsConstructor
@Slf4j
public class LocationService {

    private final GeofenceRepository geofenceRepo;
    private final SpoofAlertRepository spoofAlertRepo;
    private final GeofenceAlgorithm algorithm;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    @Transactional
    public ValidateLocationResponse validateLocation(ValidateLocationRequest request,
                                                      UUID employeeId, UUID companyId) {
        // Spoof Detection Layer
        String spoofReason = null;

        // 1. Mock location flag from device metadata
        if (Boolean.TRUE.equals(request.isMockLocation())) {
            spoofReason = "MOCK_LOCATION_FLAG";
        }

        // 2. GPS accuracy too low (> 500m)
        if (request.accuracy() != null && request.accuracy() > 500.0) {
            spoofReason = "LOW_GPS_ACCURACY";
        }

        // 3. Speed impossibility check
        if (request.lastLatitude() != null && request.timeSinceLastCheckSeconds() != null) {
            double dist = algorithm.haversineDistance(
                    request.lastLatitude(), request.lastLongitude(),
                    request.latitude(), request.longitude());
            if (algorithm.isSpeedImpossible(dist, request.timeSinceLastCheckSeconds())) {
                spoofReason = "SPEED_IMPOSSIBILITY";
            }
        }

        // If spoof detected — raise alert and publish event
        if (spoofReason != null) {
            SpoofAlert alert = SpoofAlert.builder()
                    .employeeId(employeeId)
                    .companyId(companyId)
                    .alertType(spoofReason)
                    .description("Spoof detected: " + spoofReason)
                    .latitude(request.latitude())
                    .longitude(request.longitude())
                    .build();
            spoofAlertRepo.save(alert);

            kafkaTemplate.send(KafkaTopics.FRAUD_EVENTS,
                    KafkaEvent.of("spoof.detected",
                            Map.of("employeeId", employeeId, "reason", spoofReason),
                            UUID.randomUUID().toString()));

            return new ValidateLocationResponse(false, -1, null, null, true, spoofReason);
        }

        // Geofence Validation
        List<Geofence> fences = geofenceRepo.findByCompanyIdAndActiveTrue(companyId);
        AtomicReference<Double> minDistance = new AtomicReference<>(Double.MAX_VALUE);
        AtomicReference<Geofence> matchedFence = new AtomicReference<>(null);
        boolean inside = false;

        for (Geofence fence : fences) {
            if (fence.getType() == Geofence.GeofenceType.CIRCLE) {
                double dist = algorithm.haversineDistance(
                        request.latitude(), request.longitude(),
                        fence.getCenterLatitude(), fence.getCenterLongitude());
                if (dist < minDistance.get()) minDistance.set(dist);
                if (algorithm.isInsideCircle(request.latitude(), request.longitude(),
                        fence.getCenterLatitude(), fence.getCenterLongitude(), fence.getRadiusMeters())) {
                    inside = true;
                    matchedFence.set(fence);
                    break;
                }
            } else if (fence.getType() == Geofence.GeofenceType.POLYGON) {
                List<double[]> vertices = fence.getVertices().stream()
                        .map(v -> new double[]{v.getLatitude(), v.getLongitude()})
                        .toList();
                if (algorithm.isInsidePolygon(request.latitude(), request.longitude(), vertices)) {
                    inside = true;
                    matchedFence.set(fence);
                    break;
                }
            }
        }

        String geofenceName = matchedFence.get() != null ? matchedFence.get().getName() : null;
        String mode = matchedFence.get() != null ? matchedFence.get().getEnforcementMode().name() : null;

        kafkaTemplate.send(KafkaTopics.LOCATION_EVENTS,
                KafkaEvent.of("location.validated",
                        Map.of("employeeId", employeeId, "inside", inside),
                        UUID.randomUUID().toString()));

        return new ValidateLocationResponse(inside, minDistance.get(), geofenceName, mode, false, null);
    }

    @Transactional
    public Geofence createGeofence(UUID companyId, String name, Geofence.GeofenceType type,
                                    Double centerLat, Double centerLon, Double radius,
                                    List<GeofenceVertex> vertices) {
        Geofence fence = Geofence.builder()
                .companyId(companyId)
                .name(name)
                .type(type)
                .centerLatitude(centerLat)
                .centerLongitude(centerLon)
                .radiusMeters(radius)
                .vertices(vertices != null ? vertices : new ArrayList<>())
                .build();
        return geofenceRepo.save(fence);
    }

    public List<Geofence> listGeofences(UUID companyId) {
        return geofenceRepo.findByCompanyIdAndActiveTrue(companyId);
    }

    @Transactional
    public void deleteGeofence(UUID id) {
        Geofence fence = geofenceRepo.findById(id)
                .orElseThrow(() -> new com.voltaura.common.exception.ResourceNotFoundException("Geofence", id));
        fence.setActive(false);
        geofenceRepo.save(fence);
    }
}
