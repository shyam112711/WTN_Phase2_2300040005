# Capstone architecture

```text
React / Angular UI -> API Gateway :8080 -> Student :8081 / Course :8082 / Marks :8083
                                   Eureka Discovery :8761
Student Service -> Kafka topic student-events -> Marks Service
Student Service -> OpenFeign -> Course Service
Resilience4J protects downstream calls; JWT secures APIs with ADMIN, FACULTY and STUDENT roles.
Each service owns its own database/schema.
```

Demo: explain problem and architecture; register a student; verify Student DB; show Kafka event consumed by Marks; show Eureka registrations; call APIs directly and via Gateway; demonstrate Feign; stop Course Service and show circuit-breaker fallback; log in with different roles; show JUnit/Mockito report, Postman collection, GitHub, SQL, screenshots and demo video.

This is a target design. Do not claim JWT, Kafka or distributed services are deployed until the independent applications and infrastructure are implemented and tested.
