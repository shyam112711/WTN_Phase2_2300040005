const studentName: string = 'Asha';
const marks: number[] = [80, 90, 75];
for (let i=0;i<marks.length;i++) console.log(`Subject ${i+1}: ${marks[i]}`);
const average=marks.reduce((sum,m)=>sum+m,0)/marks.length;
function result(mark:number):string{return mark>=40?'PASS':'FAIL';}
console.log(studentName,'average=',average,result(average));
interface Learner { id:number; name:string; }
class Candidate implements Learner {
 constructor(public id:number,public name:string){}
 show():void{console.log(this.id,this.name);}
}
class DiplomaCandidate extends Candidate {
 constructor(id:number,name:string,public specialization:string){super(id,name);}
}
new DiplomaCandidate(10,'Ravi','ECE').show();
