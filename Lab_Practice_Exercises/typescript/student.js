"use strict";
class Student {
    id;
    name;
    email;
    marks;
    constructor(id, name, email, marks) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.marks = marks;
    }
    result() { return this.marks >= 40 ? 'PASS' : 'FAIL'; }
    details() { console.log(`${this.id} ${this.name} ${this.email} ${this.marks} ${this.result()}`); }
}
class GraduateStudent extends Student {
    specialization;
    constructor(id, name, email, marks, specialization) {
        super(id, name, email, marks);
        this.specialization = specialization;
    }
}
const students = [
    new Student(1, 'Asha', 'asha@example.com', 85),
    new Student(2, 'Ravi', 'ravi@example.com', 35)
];
students.forEach(s => s.details());
const total = students.reduce((sum, s) => sum + s.marks, 0);
console.log('Average:', total / students.length);
