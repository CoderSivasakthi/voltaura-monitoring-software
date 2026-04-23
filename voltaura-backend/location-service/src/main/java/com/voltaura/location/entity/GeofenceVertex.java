package com.voltaura.location.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "geofence_vertices", schema = "location_schema")
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class GeofenceVertex {

    @Id @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "geofence_id", nullable = false)
    private Geofence geofence;

    @Column(name = "vertex_order")
    private Integer vertexOrder;

    @Column(nullable = false)
    private Double latitude;

    @Column(nullable = false)
    private Double longitude;
}
