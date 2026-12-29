# Microservices lab blueprints

Create separate Spring Boot applications using the versions compatible with your Spring Boot release.

## Suggested services
- discovery-server: Eureka Server, port 8761
- student-service: port 8081
- course-service: port 8082
- marks-service: port 8083
- api-gateway: port 8080

## Eureka server
Add `spring-cloud-starter-netflix-eureka-server`, enable:
```java
@SpringBootApplication
@EnableEurekaServer
public class DiscoveryServerApplication {
 public static void main(String[] args) {
  SpringApplication.run(DiscoveryServerApplication.class,args);
 }
}
```
`application.properties`:
```properties
server.port=8761
eureka.client.register-with-eureka=false
eureka.client.fetch-registry=false
```

## Register a service
Add `spring-cloud-starter-netflix-eureka-client`:
```properties
spring.application.name=student-service
server.port=8081
eureka.client.service-url.defaultZone=http://localhost:8761/eureka/
```

## Gateway
Use `spring-cloud-starter-gateway` and configure:
```yaml
server:
  port: 8080
spring:
  cloud:
    gateway:
      discovery:
        locator:
          enabled: true
          lower-case-service-id: true
      routes:
        - id: student-route
          uri: lb://STUDENT-SERVICE
          predicates:
            - Path=/api/students/**
          filters:
            - StripPrefix=1
        - id: course-route
          uri: lb://COURSE-SERVICE
          predicates:
            - Path=/api/courses/**
          filters:
            - StripPrefix=1
        - id: marks-route
          uri: lb://MARKS-SERVICE
          predicates:
            - Path=/api/marks/**
          filters:
            - StripPrefix=1
```

## OpenFeign
Add `spring-cloud-starter-openfeign`:
```java
@EnableFeignClients
@SpringBootApplication
public class StudentServiceApplication {}
```
```java
@FeignClient(name="course-service")
public interface CourseClient {
 @GetMapping("/courses/student/{studentId}")
 List<CourseDto> coursesForStudent(@PathVariable Long studentId);
}
```

## Resilience4J
Add `spring-cloud-starter-circuitbreaker-resilience4j`:
```java
@CircuitBreaker(name="courseService", fallbackMethod="courseFallback")
public List<CourseDto> courses(Long studentId) {
 return courseClient.coursesForStudent(studentId);
}
public List<CourseDto> courseFallback(Long studentId, Throwable ex) {
 return List.of();
}
```
Example properties:
```properties
resilience4j.circuitbreaker.instances.courseService.sliding-window-size=5
resilience4j.circuitbreaker.instances.courseService.failure-rate-threshold=50
resilience4j.circuitbreaker.instances.courseService.wait-duration-in-open-state=10s
```

## Kafka
Add `spring-kafka`:
```java
public record StudentRegisteredEvent(Long studentId, String studentName) {}
```
Producer:
```java
@Service
public class StudentEventProducer {
 private final KafkaTemplate<String, StudentRegisteredEvent> kafka;
 public StudentEventProducer(KafkaTemplate<String, StudentRegisteredEvent> kafka) { this.kafka=kafka; }
 public void publish(StudentRegisteredEvent event) { kafka.send("student-events", event.studentId().toString(), event); }
}
```
Consumer:
```java
@Component
public class StudentEventConsumer {
 @KafkaListener(topics="student-events", groupId="marks-service")
 public void receive(StudentRegisteredEvent event) {
  System.out.println("New student registered: " + event.studentName());
 }
}
```
Configure JSON serializer/deserializer and trusted packages for the event package. Start Kafka locally or via Docker before running producer/consumer.
