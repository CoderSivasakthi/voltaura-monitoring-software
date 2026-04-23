package com.voltaura.attendance.repository;

import com.voltaura.attendance.entity.TrustScore;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TrustScoreRepository extends JpaRepository<TrustScore, UUID> {
    Optional<TrustScore> findTopByEmployeeIdOrderByCalculatedAtDesc(UUID employeeId);
    List<TrustScore> findTop30ByEmployeeIdOrderByCalculatedAtDesc(UUID employeeId);
}
