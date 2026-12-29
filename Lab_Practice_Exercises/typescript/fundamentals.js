"use strict";
const studentName = 'Asha';
const marks = [80, 90, 75];
for (let i = 0; i < marks.length; i++)
    console.log(`Subject ${i + 1}: ${marks[i]}`);
const average = marks.reduce((sum, m) => sum + m, 0) / marks.length;
function result(mark) { return mark >= 40 ? 'PASS' : 'FAIL'; }
console.log(studentName, 'average=', average, result(average));
class Candidate {
    id;
    name;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    show() { console.log(this.id, this.name); }
}
class DiplomaCandidate extends Candidate {
    specialization;
    constructor(id, name, specialization) {
        super(id, name);
        this.specialization = specialization;
    }
}
new DiplomaCandidate(10, 'Ravi', 'ECE').show();
