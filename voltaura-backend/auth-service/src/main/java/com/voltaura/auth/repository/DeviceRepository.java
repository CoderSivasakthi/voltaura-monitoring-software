package com.voltaura.auth.repository;

import com.voltaura.auth.entity.Device;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface DeviceRepository extends JpaRepository<Device, UUID> {
    List<Device> findByEmployeeId(UUID employeeId);
    boolean existsByDeviceFingerprint(String fingerprint);
}
