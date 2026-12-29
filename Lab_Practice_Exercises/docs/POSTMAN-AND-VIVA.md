# API checks and viva preparation

## Sample POST body
```json
{
  "studentName": "Asha",
  "department": "ECE",
  "email": "asha@example.com",
  "marks": 88
}
```

## Expected HTTP status
- GET all / GET by id: 200 OK
- POST: 201 Created
- PUT: 200 OK
- DELETE: 204 No Content
- Missing student: 404 Not Found
- Invalid request: 400 Bad Request
- Duplicate email: 409 Conflict

## SQL verification
```sql
USE studentdb;
SELECT * FROM students;
SELECT * FROM students WHERE department='ECE';
SELECT * FROM students WHERE marks > 80;
```

## Common viva questions
1. GET vs POST? GET reads; POST creates a resource.
2. PUT vs PATCH? PUT replaces resource representation; PATCH partially updates.
3. What is JpaRepository? Spring Data interface providing CRUD, paging and sorting.
4. What is dependency injection? Container supplies an object's dependencies.
5. Why service layer? Separates business logic from HTTP/controller concerns.
6. What is @ControllerAdvice? Centralized exception handling across controllers.
7. What is DTO? Data Transfer Object used to shape API input/output.
8. Monolith vs microservices? Single deployable unit vs independently deployable services.
9. Eureka? Service registry/discovery.
10. Gateway? Single entry point for routing and cross-cutting concerns.
11. Feign? Declarative HTTP client for service calls.
12. Circuit breaker states? CLOSED allows calls, OPEN blocks calls, HALF_OPEN tests recovery.
13. Kafka topic? Named event stream partitioned for scalable consumption.
14. useState? React hook for component state.
15. useEffect? React hook for synchronizing with external systems/lifecycle-like effects.
16. @Input/@Output? Angular parent-to-child and child-to-parent communication.
17. Reactive vs template-driven forms? Model-driven explicit form control vs template-oriented forms.
