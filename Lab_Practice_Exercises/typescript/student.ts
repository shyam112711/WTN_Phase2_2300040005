interface Person { name: string; email: string; }
class Student implements Person {
  constructor(public id:number, public name:string, public email:string, public marks:number) {}
  result():string { return this.marks >= 40 ? 'PASS' : 'FAIL'; }
  details():void { console.log(`${this.id} ${this.name} ${this.email} ${this.marks} ${this.result()}`); }
}
class GraduateStudent extends Student {
  constructor(id:number,name:string,email:string,marks:number,public specialization:string) {
    super(id,name,email,marks);
  }
}
const students:Student[] = [
 new Student(1,'Asha','asha@example.com',85),
 new Student(2,'Ravi','ravi@example.com',35)
];
students.forEach(s=>s.details());
const total = students.reduce((sum,s)=>sum+s.marks,0);
console.log('Average:', total/students.length);
