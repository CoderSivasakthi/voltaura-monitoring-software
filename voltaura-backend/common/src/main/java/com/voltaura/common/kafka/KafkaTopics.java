package com.voltaura.common.kafka;

public final class KafkaTopics {
    private KafkaTopics() {}

    public static final String EMPLOYEE_EVENTS       = "voltaura.employee.events";
    public static final String ATTENDANCE_EVENTS     = "voltaura.attendance.events";
    public static final String LOCATION_EVENTS       = "voltaura.location.events";
    public static final String NOTIFICATION_EVENTS   = "voltaura.notification.events";
    public static final String FRAUD_EVENTS          = "voltaura.fraud.events";
    public static final String TRUST_SCORE_UPDATES   = "voltaura.trust.score.updates";
}
