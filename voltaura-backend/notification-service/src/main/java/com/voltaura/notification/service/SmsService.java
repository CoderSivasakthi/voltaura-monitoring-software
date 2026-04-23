package com.voltaura.notification.service;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class SmsService {

    @Value("${twilio.account-sid}")
    private String accountSid;

    @Value("${twilio.auth-token}")
    private String authToken;

    @Value("${twilio.from-number}")
    private String fromNumber;

    @PostConstruct
    public void init() {
        Twilio.init(accountSid, authToken);
    }

    public boolean sendSms(String body) {
        try {
            // In real usage, toNumber would come from the employee's phone via preferences
            log.info("[SMS Stub] Would send SMS: {}", body);
            // Message message = Message.creator(new PhoneNumber(toNumber), new PhoneNumber(fromNumber), body).create();
            return true;
        } catch (Exception e) {
            log.error("Twilio error: {}", e.getMessage());
            return false;
        }
    }
}
