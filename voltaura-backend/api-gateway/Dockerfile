# Stage 1: Use JDK (has 'jar' tool) to inject the RSA key into the fat JAR classpath
FROM eclipse-temurin:21-jdk-alpine AS patcher
WORKDIR /patch
COPY build/libs/ /tmp/libs/
RUN set -eux; \
    JAR_PATH="$(find /tmp/libs -maxdepth 1 -type f -name '*.jar' ! -name '*-plain.jar' | head -n 1)"; \
    test -n "$JAR_PATH"; \
    cp "$JAR_PATH" app.jar
COPY src/main/resources/keys/ BOOT-INF/classes/keys/
RUN jar uf app.jar BOOT-INF/classes/keys/

# Stage 2: Lightweight JRE runtime
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=patcher /patch/app.jar app.jar
EXPOSE 8090
ENTRYPOINT ["java", "-jar", "app.jar"]
