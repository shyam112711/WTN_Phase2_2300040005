# IntelliJ – Open, Run and Verify

## 1. Extract and open
1. Extract this ZIP to `C:\WTN-Complete` (do not open the ZIP directly).
2. IntelliJ IDEA → File → Open → select `backend/student-management`, the folder containing `pom.xml`.
3. Trust the project and allow Maven import/downloads.
4. File → Project Structure → Project SDK → select JDK 21.
5. Maven tool window → Reload All Maven Projects.

## 2. MySQL setup
1. Start MySQL Server and open MySQL Workbench.
2. Execute `database/studentdb.sql` from this ZIP.
3. Open `backend/student-management/src/main/resources/application.properties`.
4. Set `spring.datasource.username` and `spring.datasource.password` to your local MySQL credentials. Keep port 3306 unless yours differs.

## 3. Run backend
1. In IntelliJ open `StudentManagementApplication.java`.
2. Click the green Run icon beside `main`.
3. Wait for the console message indicating Tomcat started on port 8080 and the application started.
4. Keep the process running.

Alternative in IntelliJ Terminal:
```bash
cd backend/student-management
mvn clean test
mvn spring-boot:run
```

## 4. Verify APIs
- Swagger: `http://localhost:8080/swagger-ui/index.html`
- GET all: `http://localhost:8080/students`
- Import `postman/Student-Management.postman_collection.json` in Postman.

POST body (Body → raw → JSON):
```json
{
  "studentName": "Asha",
  "department": "ECE",
  "email": "asha.demo@example.com",
  "marks": 88
}
```
Expected: POST 201, GET 200, PUT 200, DELETE 204, invalid request 400, missing ID 404, duplicate email 409. Use the generated studentId from POST in later requests.

Verify database:
```sql
USE studentdb;
SELECT * FROM students;
```

## 5. Run React
Open `react/student-react-app` in IntelliJ. In its terminal:
```bash
npm install
npm run dev
```
Open the Vite URL, usually `http://localhost:5173`. Keep Spring Boot running.

## 6. TypeScript and Node
```bash
cd typescript
npx -p typescript tsc student.ts
node student.js
```
For Node examples:
```bash
cd nodejs
node server.js
```
Open `http://localhost:3000/students`.

## 7. Angular
Create a real CLI workspace:
```bash
npm install -g @angular/cli
ng new student-angular-app --routing --style=css
cd student-angular-app
ng serve -o
```
Adapt examples from `angular/examples` into `src/app`. For current standalone Angular, configure `provideHttpClient()` and `provideRouter(routes)` in `app.config.ts`. Install Material using `ng add @angular/material`.

## Common errors
- MySQL access denied: check username/password and MySQL service.
- Port 8080 busy: stop another Spring Boot run or change `server.port`.
- React network error: backend must run; check browser console/CORS.
- Maven dependency issue: reload Maven and confirm internet access.
- Angular HttpClient provider issue: configure `provideHttpClient()` or import `HttpClientModule` in the correct module.
