# Exercise map and what to demonstrate

## Backend
1. REST CRUD: `StudentController` implements GET/POST/PUT/DELETE.
2. Postman: import `postman/Student-Management.postman_collection.json`.
3. JPA/MySQL: `Student`, `StudentRepository`, `application.properties`, SQL script.
4. Derived queries: department, name, marks greater than; JPQL example included.
5. Pagination/sorting: `GET /students/page?page=0&size=5&sortBy=studentName`.
6. Relationships: practice separately with `@OneToOne`, `@OneToMany`, `@ManyToMany`; avoid adding all mappings blindly to the same entity without join-table design.
7. Validation: `@NotBlank`, `@Email`, `@DecimalMin`, `@DecimalMax`.
8. Exceptions: custom not-found/duplicate exceptions and `@RestControllerAdvice`.
9. Testing: Mockito service tests included. For MockMvc, add `@WebMvcTest(StudentController.class)`, mock `StudentService`, and use `MockMvc` to call `/students`.
10. OpenAPI: Springdoc dependency; Swagger UI at `/swagger-ui/index.html`.
11. Monolith: combine Student, Course, Marks and Department packages in one deployable app.
12. Microservices: separate services, each owns its data and REST API. See blueprints.
13. Eureka/Gateway/Feign/Resilience4J/Kafka: see `backend/microservices-blueprints/README.md`.

## React
The Vite app demonstrates components, props, state, events, refs, useEffect, Context, Router, API CRUD list/create/delete, loading and error handling. Extend with update form, HOC `withLogger`, render-props component and protected route.

## TypeScript
`typescript/student.ts` demonstrates interface, class, constructor, methods, inheritance, array, loops and calculations. Compile with `npx tsc student.ts`.

## Angular
The Angular starter demonstrates component, service, DI, HttpClient, ngOnInit, template-driven form, ngFor/ngIf, and CRUD list/create/delete. Add routes, reactive forms, Angular Material table/paginator/sort/dialog as separate exercises.

## Capstone
Use Student, Course and Marks services as separate deployables. Gateway routes external requests; Eureka resolves service names; Feign handles synchronous service calls; Kafka handles asynchronous events; Resilience4J handles transient downstream failures; JWT validates identity and roles.
