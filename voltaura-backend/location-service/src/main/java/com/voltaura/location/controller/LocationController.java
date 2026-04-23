package com.voltaura.location.controller;

import com.voltaura.common.dto.ApiResponse;
import com.voltaura.location.dto.*;
import com.voltaura.location.entity.Geofence;
import com.voltaura.location.repository.SpoofAlertRepository;
import com.voltaura.location.service.LocationService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Tag(name = "Location & Geofence")
public class LocationController {

    private final LocationService locationService;
    private final SpoofAlertRepository spoofAlertRepo;

    @PostMapping("/location/validate")
    public ResponseEntity<ApiResponse<ValidateLocationResponse>> validate(
            @Valid @RequestBody ValidateLocationRequest request,
            @RequestHeader("X-Employee-Id") UUID employeeId,
            @RequestHeader("X-Company-Id") UUID companyId) {
        return ResponseEntity.ok(ApiResponse.ok(locationService.validateLocation(request, employeeId, companyId)));
    }

    @PostMapping("/geofence")
    public ResponseEntity<ApiResponse<Geofence>> createGeofence(
            @RequestParam UUID companyId,
            @RequestParam String name,
            @RequestParam Geofence.GeofenceType type,
            @RequestParam(required = false) Double centerLat,
            @RequestParam(required = false) Double centerLon,
            @RequestParam(required = false) Double radius) {
        return ResponseEntity.ok(ApiResponse.ok(
                locationService.createGeofence(companyId, name, type, centerLat, centerLon, radius, null)));
    }

    @GetMapping("/geofence")
    public ResponseEntity<ApiResponse<List<Geofence>>> listGeofences(@RequestParam UUID companyId) {
        return ResponseEntity.ok(ApiResponse.ok(locationService.listGeofences(companyId)));
    }

    @DeleteMapping("/geofence/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteGeofence(@PathVariable UUID id) {
        locationService.deleteGeofence(id);
        return ResponseEntity.ok(ApiResponse.ok("Geofence deleted", null));
    }

    @GetMapping("/location/spoof-alerts")
    public ResponseEntity<?> spoofAlerts(
            @RequestParam UUID companyId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.paged(
                spoofAlertRepo.findByCompanyIdOrderByCreatedAtDesc(companyId, PageRequest.of(page, size))));
    }
}
