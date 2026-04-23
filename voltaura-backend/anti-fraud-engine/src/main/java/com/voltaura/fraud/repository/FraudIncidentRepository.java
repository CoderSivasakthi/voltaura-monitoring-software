package com.voltaura.fraud.repository;

import com.voltaura.fraud.entity.FraudIncident;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface FraudIncidentRepository extends JpaRepository<FraudIncident, UUID> {
    Page<FraudIncident> findByCompanyIdOrderByCreatedAtDesc(UUID companyId, Pageable pageable);
    Page<FraudIncident> findByEmployeeIdOrderByCreatedAtDesc(UUID employeeId, Pageable pageable);
    long countByCompanyIdAndStatus(UUID companyId, String status);
}
