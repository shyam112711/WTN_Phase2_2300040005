# Independent Microservices – implementation blueprint

Create separate Spring Boot Maven applications:
- discovery-server: 8761
- student-service: 8081
- course-service: 8082
- marks-service: 8083
- api-gateway: 8080

Use a Spring Cloud BOM compatible with the Spring Boot version selected. Do not mix arbitrary Spring Cloud versions.

## Eureka server
Dependency: `spring-cloud-starter-netflix-eureka-server`.
Main class annotations: `@SpringBootApplication @EnableEurekaServer`.
Properties:
```properties
server.port=8761
eureka.client.register-with-eureka=false
eureka.client.fetch-registry=false
```
Dashboard: `http://localhost:8761`.

## Register a service
Dependency: `spring-cloud-starter-netflix-eureka-client`.
```properties
spring.application.name=student-service
server.port=8081
eureka.client.service-url.defaultZone=http://localhost:8761/eureka/
```
Change app name/port for course and marks.

## Gateway routes (application.yml)
```yaml
server:
  port: 8080
spring:
  cloud:
    gateway:
      routes:
        - id: student
          uri: lb://STUDENT-SERVICE
          predicates: [Path=/api/students/**]
          filters: [StripPrefix=1]
        - id: course
          uri: lb://COURSE-SERVICE
          predicates: [Path=/api/courses/**]
          filters: [StripPrefix=1]
        - id: marks
          uri: lb://MARKS-SERVICE
          predicates: [Path=/api/marks/**]
          filters: [StripPrefix=1]
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
```

## OpenFeign
Add `spring-cloud-starter-openfeign`, annotate application with `@EnableFeignClients`:
```java
@FeignClient(name="course-service")
interface CourseClient {
 @GetMapping("/courses/student/{studentId}")
 List<CourseDto> findCourses(@PathVariable("studentId") Long studentId);
}
```

## Resilience4J
Add `spring-cloud-starter-circuitbreaker-resilience4j`:
```java
@CircuitBreaker(name="courseService", fallbackMethod="courseFallback")
public List<CourseDto> getCourses(Long id) { return courseClient.findCourses(id); }
public List<CourseDto> courseFallback(Long id, Throwable ex) { return List.of(); }
```
```properties
resilience4j.circuitbreaker.instances.courseService.sliding-window-size=5
resilience4j.circuitbreaker.instances.courseService.failure-rate-threshold=50
resilience4j.circuitbreaker.instances.courseService.wait-duration-in-open-state=10s
```
Stop Course Service, repeat protected calls, and inspect CLOSED → OPEN → HALF_OPEN behavior.

## Kafka
Add `spring-kafka`; configure bootstrap server `localhost:9092`, JSON serializer/deserializer and trusted packages. Create topic `student-events`.
```java
public record StudentRegisteredEvent(Long studentId, String studentName) {}
@Service class StudentEventProducer {
 private final KafkaTemplate<String, StudentRegisteredEvent> kafka;
 StudentEventProducer(KafkaTemplate<String, StudentRegisteredEvent> kafka){this.kafka=kafka;}
 void publish(StudentRegisteredEvent e){kafka.send("student-events", e.studentId().toString(), e);}
}
@Component class StudentEventConsumer {
 @KafkaListener(topics="student-events", groupId="marks-service")
 public void consume(StudentRegisteredEvent e){System.out.println("Initialize marks for "+e.studentId());}
}
```
Publish after successful student registration; Marks Service consumes and creates its initial marks record. Start Kafka before testing.
