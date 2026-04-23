package com.voltaura.location.service;

import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Geofence Algorithm Engine
 * - Circle: Haversine formula
 * - Polygon: Ray-casting (Jordan curve theorem)
 */
@Component
public class GeofenceAlgorithm {

    private static final double EARTH_RADIUS_METERS = 6_371_000.0;

    /**
     * Haversine distance between two GPS coordinates in meters.
     */
    public double haversineDistance(double lat1, double lon1, double lat2, double lon2) {
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return EARTH_RADIUS_METERS * c;
    }

    /**
     * Circle geofence check using Haversine.
     */
    public boolean isInsideCircle(double pointLat, double pointLon,
                                   double centerLat, double centerLon, double radiusMeters) {
        return haversineDistance(pointLat, pointLon, centerLat, centerLon) <= radiusMeters;
    }

    /**
     * Polygon geofence check using Ray-Casting algorithm.
     * @param pointLat point latitude
     * @param pointLon point longitude
     * @param vertices list of [lat, lon] pairs forming the polygon
     */
    public boolean isInsidePolygon(double pointLat, double pointLon, List<double[]> vertices) {
        int n = vertices.size();
        boolean inside = false;
        int j = n - 1;
        for (int i = 0; i < n; i++) {
            double xi = vertices.get(i)[0], yi = vertices.get(i)[1];
            double xj = vertices.get(j)[0], yj = vertices.get(j)[1];
            boolean intersect = ((yi > pointLon) != (yj > pointLon))
                    && (pointLat < (xj - xi) * (pointLon - yi) / (yj - yi) + xi);
            if (intersect) inside = !inside;
            j = i;
        }
        return inside;
    }

    /**
     * Speed impossibility check: if speed > 200 km/h suspect spoofing
     */
    public boolean isSpeedImpossible(double distanceMeters, long timeDeltaSeconds) {
        if (timeDeltaSeconds <= 0) return false;
        double speedKmh = (distanceMeters / timeDeltaSeconds) * 3.6;
        return speedKmh > 200.0;
    }
}
