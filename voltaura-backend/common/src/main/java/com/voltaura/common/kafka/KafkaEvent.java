package com.voltaura.common.kafka;

import java.time.Instant;

public record KafkaEvent<T>(
        String eventType,
        T payload,
        Instant timestamp,
        String correlationId
) {
    public static <T> KafkaEvent<T> of(String eventType, T payload, String correlationId) {
        return new KafkaEvent<>(eventType, payload, Instant.now(), correlationId);
    }
}
