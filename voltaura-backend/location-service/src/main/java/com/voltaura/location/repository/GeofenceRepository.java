package com.voltaura.location.repository;

import com.voltaura.location.entity.Geofence;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface GeofenceRepository extends JpaRepository<Geofence, UUID> {
    List<Geofence> findByCompanyIdAndActiveTrue(UUID companyId);
}
