package com.voltaura.gateway.filter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.PublicKey;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;
import java.util.List;

@Component
@Slf4j
public class JwtValidationGatewayFilterFactory extends AbstractGatewayFilterFactory<Object> {

    private final PublicKey publicKey;

    public JwtValidationGatewayFilterFactory(@Value("${jwt.public-key-path}") String publicKeyPath) throws Exception {
        this.publicKey = loadPublicKey(publicKeyPath);
    }

    @Override
    public GatewayFilter apply(Object config) {
        return (exchange, chain) -> {
            String authHeader = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
                return exchange.getResponse().setComplete();
            }

            String token = authHeader.substring(7);
            try {
                Claims claims = Jwts.parser()
                        .verifyWith(publicKey)
                        .build()
                        .parseSignedClaims(token)
                        .getPayload();

                // Forward user context as headers to downstream services
                String companyId = claims.get("companyId", String.class);
                ServerWebExchange mutatedExchange = exchange.mutate()
                        .request(r -> {
                            r.header("X-Employee-Id", claims.getSubject());
                            r.header("X-Employee-Email", claims.get("email", String.class));
                            r.header("X-Employee-Roles", String.join(",", claims.get("roles", List.class)));
                            if (companyId != null) {
                                r.header("X-Company-Id", companyId);
                            }
                        }).build();

                return chain.filter(mutatedExchange);
            } catch (Exception e) {
                log.warn("JWT validation failed: {}", e.getMessage());
                exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
                return exchange.getResponse().setComplete();
            }
        };
    }

    private PublicKey loadPublicKey(String path) throws Exception {
        String resourcePath = path.replace("classpath:", "");
        try (InputStream is = getClass().getResourceAsStream("/" + resourcePath)) {
            if (is == null) throw new IOException("Public key not found: " + path);
            String pem = new String(is.readAllBytes(), StandardCharsets.UTF_8)
                    .replace("-----BEGIN PUBLIC KEY-----", "")
                    .replace("-----END PUBLIC KEY-----", "")
                    .replaceAll("\\s+", "");
            byte[] decoded = Base64.getDecoder().decode(pem);
            return KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(decoded));
        }
    }
}
