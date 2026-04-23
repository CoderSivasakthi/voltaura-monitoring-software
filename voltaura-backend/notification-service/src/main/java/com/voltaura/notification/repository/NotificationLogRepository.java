package com.voltaura.notification.repository;

import com.voltaura.notification.entity.NotificationLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface NotificationLogRepository extends JpaRepository<NotificationLog, UUID> {
    Page<NotificationLog> findByCompanyIdOrderByCreatedAtDesc(UUID companyId, Pageable pageable);
    Page<NotificationLog> findByEmployeeIdOrderByCreatedAtDesc(UUID employeeId, Pageable pageable);
}
