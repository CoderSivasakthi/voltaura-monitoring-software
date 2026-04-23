package com.voltaura.location.repository;

import com.voltaura.location.entity.SpoofAlert;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface SpoofAlertRepository extends JpaRepository<SpoofAlert, UUID> {
    Page<SpoofAlert> findByCompanyIdOrderByCreatedAtDesc(UUID companyId, Pageable pageable);
}
