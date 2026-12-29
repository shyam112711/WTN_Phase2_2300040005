# Wipro TalentNext – Full Stack Practical Pack

This pack is an executable learning starter for the syllabus supplied.

## Structure
- `backend/student-management`: Spring Boot REST + JPA + MySQL + validation + exception handling + Swagger + tests
- `backend/microservices-blueprints`: configuration examples for Eureka, Gateway, Feign, Resilience4J and Kafka
- `react/student-react-app`: React/Vite CRUD UI starter
- `typescript`: TypeScript fundamentals
- `angular/student-angular-app`: Angular service/component/form starter
- `database/studentdb.sql`: database setup
- `postman`: sample Postman collection
- `docs`: setup, exercise mapping, testing and viva notes

## Requirements
- Java 21
- Maven 3.9+
- MySQL 8+
- Node.js LTS and npm
- IntelliJ IDEA / VS Code
- Postman
- Docker Desktop (recommended for Kafka)

## Run backend
1. Create the database using `database/studentdb.sql`.
2. Update credentials in `backend/student-management/src/main/resources/application.properties`.
3. From `backend/student-management`, run `mvn spring-boot:run`.
4. Open `http://localhost:8080/swagger-ui/index.html`.

## Run React
From `react/student-react-app`:
```bash
npm install
npm run dev
```

## Important
The syllabus is larger than a single small application. The REST/JPA application is the runnable core. Distributed-system topics (Eureka, Gateway, Kafka, circuit breaker) are provided as configuration/code blueprints to extend into independent services. Use the exercise map in `docs/EXERCISE-MAP.md` to track each lab.
