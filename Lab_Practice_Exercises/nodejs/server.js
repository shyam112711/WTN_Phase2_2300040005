const http = require('http');
const fs = require('fs');
const path = require('path');
const students = [
 {studentId:1,studentName:'Asha',department:'ECE',marks:88},
 {studentId:2,studentName:'Ravi',department:'CSE',marks:76}
];
http.createServer((req,res)=>{
 if(req.url==='/students' && req.method==='GET'){
  res.writeHead(200,{'Content-Type':'application/json'}); return res.end(JSON.stringify(students));
 }
 if(req.url==='/write-report' && req.method==='GET'){
  fs.writeFileSync(path.join(__dirname,'report.txt'),JSON.stringify(students,null,2));
  res.writeHead(200,{'Content-Type':'text/plain'}); return res.end('report.txt created');
 }
 res.writeHead(404,{'Content-Type':'application/json'}); res.end(JSON.stringify({error:'Not found'}));
}).listen(3000,()=>console.log('Server: http://localhost:3000/students'));
