import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({selector:'app-student-form',standalone:true,imports:[CommonModule,ReactiveFormsModule],template:`
<form [formGroup]="form" (ngSubmit)="submit()">
 <input formControlName="studentName" placeholder="Student name">
 <small *ngIf="form.controls.studentName.touched && form.controls.studentName.invalid">Name required (min 2 chars)</small>
 <input formControlName="email" placeholder="Email">
 <small *ngIf="form.controls.email.touched && form.controls.email.invalid">Valid email required</small>
 <input formControlName="rollNumber" placeholder="Roll number">
 <button [disabled]="form.invalid">Submit</button>
</form>`})
export class StudentFormComponent {
 form;
 constructor(fb:FormBuilder){this.form=fb.group({studentName:['',[Validators.required,Validators.minLength(2)]],email:['',[Validators.required,Validators.email]],rollNumber:['',[Validators.required,Validators.pattern(/^[A-Za-z0-9-]+$/)]]});}
 submit(){if(this.form.valid) console.log(this.form.value);}
}
