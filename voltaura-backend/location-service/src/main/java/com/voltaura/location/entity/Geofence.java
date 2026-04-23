package com.voltaura.location.entity;

import com.voltaura.common.entity.BaseEntity;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "geofences", schema = "location_schema")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class Geofence extends BaseEntity {

    @Column(name = "company_id", nullable = false)
    private UUID companyId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private GeofenceType type;

    @Column(name = "center_latitude")
    private Double centerLatitude;

    @Column(name = "center_longitude")
    private Double centerLongitude;

    @Column(name = "radius_meters")
    private Double radiusMeters;

    @Column(name = "is_active")
    private boolean active = true;

    @Column(name = "enforcement_mode")
    @Enumerated(EnumType.STRING)
    private EnforcementMode enforcementMode = EnforcementMode.STRICT;

    @OneToMany(mappedBy = "geofence", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderBy("vertexOrder ASC")
    private List<GeofenceVertex> vertices = new ArrayList<>();

    public enum GeofenceType { CIRCLE, POLYGON }
    public enum EnforcementMode { STRICT, WARNING, PASSIVE }
}
