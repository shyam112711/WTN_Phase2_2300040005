# Library Management System — Wipro Capstone MVP

A learning-oriented Java 21 + Spring Boot microservices and React application.

## Included
- React frontend (Vite)
- Spring Boot services: discovery, API gateway, auth, users, books, issues, fines, reservations
- MySQL database (one database for this learning MVP; tables are service-owned)
- Docker Compose for MySQL and Kafka
- REST endpoints and a starter SQL script

## Important scope notes
This is a functional educational MVP, not a production-hardened library platform.
- Auth service implements registration, BCrypt password hashing and signed JWT issuance. The gateway currently routes requests but does not yet enforce JWT authorization on every route.
- Service-to-service calls use local HTTP URLs configured in application properties.
- Kafka is provisioned for the next integration step; domain events are not yet wired into every workflow.
- Fine calculation is implemented as a service endpoint. Issue/return workflow calls the book service to adjust availability.
- For a real deployment, add migrations, stronger validation, refresh tokens, audit logs, rate limiting, integration tests, and per-service database isolation.

## Prerequisites
- JDK 21
- Node.js 24 LTS recommended
- Maven 3.9+
- MySQL 8 (or Docker Desktop)
- IntelliJ IDEA
- Optional: Postman

## 1. Start infrastructure
From the project root:
```bash
docker compose up -d
```
This starts MySQL on `localhost:3306` and Kafka on `localhost:9092`.
Default local database credentials:
- database: `library_management`
- username: `library_user`
- password: `library_pass`

If you already have MySQL installed, create the database and user using `database/schema.sql`, then you can skip the MySQL container.

## 2. Build backend
Open `backend/pom.xml` as a Maven project in IntelliJ, or run:
```bash
cd backend
mvn clean package -DskipTests
```

## 3. Run backend services
Run each service in a separate IntelliJ run configuration or terminal, in this order:
```bash
cd backend/discovery-server && mvn spring-boot:run
cd backend/api-gateway && mvn spring-boot:run
cd backend/auth-service && mvn spring-boot:run
cd backend/user-service && mvn spring-boot:run
cd backend/book-service && mvn spring-boot:run
cd backend/fine-service && mvn spring-boot:run
cd backend/issue-service && mvn spring-boot:run
cd backend/reservation-service && mvn spring-boot:run
```
Each command needs its own terminal. Ports:
- Eureka: 8761
- Gateway: 8080
- Auth: 8081
- User: 8082
- Book: 8083
- Issue: 8084
- Fine: 8085
- Reservation: 8086

Direct service URLs are used by the starter React app for simplicity. Gateway routes are also configured.

## 4. Run frontend
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

Create a student or librarian account from Register. For a first librarian account, choose `LIBRARIAN` in the registration role selector. In a real system, librarian role assignment must be restricted to an administrator.

## 5. Demo flow
1. Register a student account.
2. Register a librarian account (demo only).
3. Login.
4. Add books as librarian.
5. Search books.
6. Issue a book to the logged-in student (MVP issue screen accepts user ID).
7. Return the issue and inspect fine calculation.
8. Reserve a book.

## API overview
- Auth: `POST /api/auth/register`, `POST /api/auth/login` (returns a signed 8-hour JWT)
- Users: `GET /api/users`, `GET /api/users/{id}`
- Books: `GET /api/books`, `GET /api/books/{id}`, `POST /api/books`, `PUT /api/books/{id}`, `DELETE /api/books/{id}`, `PATCH /api/books/{id}/availability?delta=-1`
- Issues: `GET /api/issues`, `POST /api/issues`, `POST /api/issues/{id}/return`
- Fines: `POST /api/fines/calculate`
- Reservations: `GET /api/reservations`, `POST /api/reservations`

## Troubleshooting
- `java -version` and `javac -version` should show 21.
- `node -v` and `npm -v` should work in a newly opened terminal.
- If Maven cannot download dependencies, check internet/proxy settings and retry.
- If port 3306 is already occupied, stop the other MySQL instance or change the Compose mapping.
- If the UI cannot reach a service, confirm that service is running and that its port matches `frontend/src/api.js`.

## Suggested evaluation improvements
- Add role-based authorization at the backend and gateway.
- Prevent self-selection of librarian role in public registration.
- Add reservation queue promotion when copies become available.
- Add fine payment records and librarian reports.
- Add JUnit/Mockito and React tests.
