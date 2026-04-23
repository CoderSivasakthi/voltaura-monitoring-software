package com.voltaura.fraud.controller;

import com.voltaura.common.dto.ApiResponse;
import com.voltaura.common.exception.ResourceNotFoundException;
import com.voltaura.fraud.entity.FraudIncident;
import com.voltaura.fraud.repository.FraudIncidentRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/fraud")
@RequiredArgsConstructor
@Tag(name = "Anti-Fraud Engine")
public class FraudController {

    private final FraudIncidentRepository incidentRepo;

    @GetMapping("/incidents")
    public ResponseEntity<?> listIncidents(
            @RequestParam UUID companyId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.paged(
                incidentRepo.findByCompanyIdOrderByCreatedAtDesc(companyId,
                        PageRequest.of(page, size, Sort.by("createdAt").descending()))));
    }

    @GetMapping("/incidents/{id}")
    public ResponseEntity<ApiResponse<FraudIncident>> getIncident(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.ok(
                incidentRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("FraudIncident", id))));
    }

    @PutMapping("/incidents/{id}/resolve")
    public ResponseEntity<ApiResponse<FraudIncident>> resolve(
            @PathVariable UUID id,
            @RequestHeader("X-Employee-Id") UUID reviewerId) {
        FraudIncident incident = incidentRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("FraudIncident", id));
        incident.setStatus("RESOLVED");
        incident.setReviewedBy(reviewerId);
        incident.setReviewedAt(java.time.Instant.now());
        return ResponseEntity.ok(ApiResponse.ok(incidentRepo.save(incident)));
    }

    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<Map<String, Long>>> summary(@RequestParam UUID companyId) {
        long openCount = incidentRepo.countByCompanyIdAndStatus(companyId, "OPEN");
        long resolvedCount = incidentRepo.countByCompanyIdAndStatus(companyId, "RESOLVED");
        return ResponseEntity.ok(ApiResponse.ok(Map.of("open", openCount, "resolved", resolvedCount)));
    }
}
