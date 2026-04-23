package com.voltaura.auth.repository;

import com.voltaura.auth.entity.Employee;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface EmployeeRepository extends JpaRepository<Employee, UUID> {
    Optional<Employee> findByEmail(String email);
    boolean existsByEmail(String email);
    Page<Employee> findByCompanyIdAndDeletedFalse(UUID companyId, Pageable pageable);
    Page<Employee> findAllByDeletedFalse(Pageable pageable);
}
