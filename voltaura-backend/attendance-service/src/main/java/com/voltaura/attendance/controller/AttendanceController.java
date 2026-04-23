package com.voltaura.attendance.controller;

import com.voltaura.attendance.dto.CheckInRequest;
import com.voltaura.attendance.entity.AttendanceRecord;
import com.voltaura.attendance.entity.TrustScore;
import com.voltaura.attendance.service.AttendanceService;
import com.voltaura.common.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/attendance")
@RequiredArgsConstructor
@Tag(name = "Attendance", description = "Check-in, Check-out, and Trust Score endpoints")
public class AttendanceController {

    private final AttendanceService attendanceService;

    @Operation(summary = "Employee Check-in")
    @PostMapping("/checkin")
    public ResponseEntity<ApiResponse<AttendanceRecord>> checkIn(
            @Valid @RequestBody CheckInRequest request,
            @RequestHeader("X-Employee-Id") UUID employeeId,
            @RequestHeader(value = "X-Company-Id", required = false) UUID companyId) {
        return ResponseEntity.ok(ApiResponse.ok(attendanceService.checkIn(request, employeeId, companyId)));
    }

    @Operation(summary = "Employee Check-out")
    @PostMapping("/checkout")
    public ResponseEntity<ApiResponse<AttendanceRecord>> checkOut(
            @RequestHeader("X-Employee-Id") UUID employeeId) {
        return ResponseEntity.ok(ApiResponse.ok(attendanceService.checkOut(employeeId)));
    }

    @Operation(summary = "Attendance history")
    @GetMapping("/history")
    public ResponseEntity<?> history(
            @RequestHeader("X-Employee-Id") UUID employeeId,
            @RequestParam Instant from,
            @RequestParam Instant to,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(ApiResponse.paged(
                attendanceService.getHistory(employeeId, from, to,
                        PageRequest.of(page, size, Sort.by("checkInTime").descending()))));
    }

    @Operation(summary = "Current trust score for employee")
    @GetMapping("/trust-score/{employeeId}")
    public ResponseEntity<ApiResponse<TrustScore>> trustScore(@PathVariable UUID employeeId) {
        return ResponseEntity.ok(ApiResponse.ok(attendanceService.getTrustScore(employeeId)));
    }

    @Operation(summary = "Flag an attendance record")
    @PutMapping("/{id}/flag")
    public ResponseEntity<ApiResponse<AttendanceRecord>> flag(
            @PathVariable UUID id,
            @RequestParam String reason) {
        return ResponseEntity.ok(ApiResponse.ok(attendanceService.flagRecord(id, reason)));
    }
}
