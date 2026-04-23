package com.voltaura.attendance.repository;

import com.voltaura.attendance.entity.AttendanceRecord;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface AttendanceRepository extends JpaRepository<AttendanceRecord, UUID> {

    @Query("SELECT a FROM AttendanceRecord a WHERE a.employeeId = :employeeId AND a.checkOutTime IS NULL ORDER BY a.checkInTime DESC")
    Optional<AttendanceRecord> findOpenSession(UUID employeeId);

    @Query("SELECT a FROM AttendanceRecord a WHERE a.employeeId = :employeeId AND a.checkInTime >= :from AND a.checkInTime <= :to ORDER BY a.checkInTime DESC")
    Page<AttendanceRecord> findHistory(UUID employeeId, Instant from, Instant to, Pageable pageable);

    @Query("SELECT a FROM AttendanceRecord a WHERE a.companyId = :companyId AND a.checkInTime >= :startOfDay AND a.checkInTime < :endOfDay")
    List<AttendanceRecord> findTodaySummary(UUID companyId, Instant startOfDay, Instant endOfDay);

    long countByEmployeeIdAndLateTrue(UUID employeeId);
    long countByEmployeeId(UUID employeeId);
}
