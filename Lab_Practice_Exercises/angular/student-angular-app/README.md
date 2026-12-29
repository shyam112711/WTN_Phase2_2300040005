# Angular practical starter
Create the CLI project:
```bash
npm install -g @angular/cli
ng new student-angular-app --routing --style=css
cd student-angular-app
ng serve -o
```
Generate:
```bash
ng generate component students
ng generate service services/student
```
Then use the sample service/component below. Angular CLI versions may generate standalone components by default; keep `standalone: true` and import `CommonModule`/`FormsModule` where needed.
