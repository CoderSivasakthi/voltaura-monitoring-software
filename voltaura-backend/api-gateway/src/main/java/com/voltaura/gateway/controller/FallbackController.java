package com.voltaura.gateway.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.time.Instant;

@RestController
@RequestMapping("/fallback")
public class FallbackController {

    @RequestMapping("/{service}")
    public ProblemDetail fallback(@PathVariable("service") String service) {
        ProblemDetail pd = ProblemDetail.forStatus(HttpStatus.SERVICE_UNAVAILABLE);
        pd.setTitle("Service Unavailable");
        pd.setDetail("The " + service + " service is currently unavailable. Please try again later.");
        pd.setType(URI.create("https://voltaura.io/errors/503"));
        pd.setProperty("timestamp", Instant.now());
        return pd;
    }
}
