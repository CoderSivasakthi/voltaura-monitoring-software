FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY build/libs/ /tmp/libs/
RUN set -eux; \
    JAR_PATH="$(find /tmp/libs -maxdepth 1 -type f -name '*.jar' ! -name '*-plain.jar' | head -n 1)"; \
    test -n "$JAR_PATH"; \
    cp "$JAR_PATH" /app/app.jar; \
    rm -rf /tmp/libs
EXPOSE 8084
ENTRYPOINT ["java", "-jar", "app.jar"]
