import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Student {
  studentId?: number; studentName: string; department: string; email: string; marks: number;
}
@Injectable({ providedIn: 'root' })
export class StudentService {
  private api = 'http://localhost:8080/students';
  constructor(private http: HttpClient) {}
  getStudents(): Observable<Student[]> { return this.http.get<Student[]>(this.api); }
  getStudentById(id:number): Observable<Student> { return this.http.get<Student>(`${this.api}/${id}`); }
  addStudent(s:Student): Observable<Student> { return this.http.post<Student>(this.api,s); }
  updateStudent(id:number,s:Student): Observable<Student> { return this.http.put<Student>(`${this.api}/${id}`,s); }
  deleteStudent(id:number): Observable<void> { return this.http.delete<void>(`${this.api}/${id}`); }
}
