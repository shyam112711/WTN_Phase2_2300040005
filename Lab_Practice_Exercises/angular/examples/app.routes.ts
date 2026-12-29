import { Routes } from '@angular/router';
import { StudentsComponent } from './students/students.component';
import { StudentFormComponent } from './student-form.component';
export const routes: Routes = [
 {path:'students',component:StudentsComponent},
 {path:'add-student',component:StudentFormComponent},
 {path:'students/:id',component:StudentsComponent},
 {path:'',redirectTo:'students',pathMatch:'full'}
];
