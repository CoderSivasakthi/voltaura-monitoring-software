package com.voltaura.common.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

public class FraudDetectedException extends ResponseStatusException {
    public FraudDetectedException(String reason) {
        super(HttpStatus.FORBIDDEN, "Fraud detected: " + reason);
    }
}
