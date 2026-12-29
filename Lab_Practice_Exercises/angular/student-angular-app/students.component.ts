import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Student, StudentService } from './student.service';

@Component({
 selector:'app-students', standalone:true,
 imports:[CommonModule,FormsModule,HttpClientModule],
 template:`
 <h2>Student Management</h2>
 <form (ngSubmit)="add()">
  <input name="studentName" [(ngModel)]="form.studentName" placeholder="Name" required>
  <input name="department" [(ngModel)]="form.department" placeholder="Department">
  <input name="email" [(ngModel)]="form.email" type="email" placeholder="Email" required>
  <input name="marks" [(ngModel)]="form.marks" type="number" min="0" max="100" required>
  <button>Add</button>
 </form>
 <p *ngIf="error">{{error}}</p>
 <p *ngIf="loading">Loading...</p>
 <ul><li *ngFor="let s of students">{{s.studentName}} – {{s.department}} – {{s.marks}}
 <button (click)="remove(s.studentId!)">Delete</button></li></ul>
 `
})
export class StudentsComponent implements OnInit {
 students:Student[]=[]; loading=false; error='';
 form:Student={studentName:'',department:'',email:'',marks:0};
 constructor(private service:StudentService){}
 ngOnInit(){this.load();}
 load(){this.loading=true;this.service.getStudents().subscribe({next:data=>{this.students=data;this.loading=false;},error:()=>{this.error='Unable to load students';this.loading=false;}});}
 add(){this.service.addStudent(this.form).subscribe({next:()=>{this.form={studentName:'',department:'',email:'',marks:0};this.load();},error:()=>this.error='Unable to add student'});}
 remove(id:number){this.service.deleteStudent(id).subscribe(()=>this.load());}
}
