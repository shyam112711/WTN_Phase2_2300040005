import React, { useEffect, useRef, useState, createContext, useContext } from 'react';
import axios from 'axios';
import { Routes, Route, Link, useParams } from 'react-router-dom';

const API = 'http://localhost:8080/students';
const AuthContext = createContext({user:'Demo User'});
function Header(){ return <header><h2>Student Management</h2><nav><Link to="/">Home</Link> | <Link to="/students">Students</Link> | <Link to="/about">About</Link></nav></header>; }
function StudentCard({student,onDelete}) {
 return <article><b>{student.studentName}</b><p>ID: {student.studentId} | {student.department}</p><p>{student.email} | Marks: {student.marks}</p><button onClick={()=>onDelete(student.studentId)}>Delete</button></article>;
}
function StudentList(){
 const [students,setStudents]=useState([]), [error,setError]=useState(''), [loading,setLoading]=useState(true);
 const [form,setForm]=useState({studentName:'',department:'',email:'',marks:''});
 const nameRef=useRef(null);
 async function load(){try{setLoading(true);const r=await axios.get(API);setStudents(r.data);setError('');}catch(e){setError('Cannot load students. Check that Spring Boot is running.');}finally{setLoading(false);}}
 useEffect(()=>{load();},[]);
 async function submit(e){e.preventDefault();try{await axios.post(API,{...form,marks:Number(form.marks)});setForm({studentName:'',department:'',email:'',marks:''});load();}catch(e){setError(e.response?.data?.error || 'Unable to save student');}}
 async function remove(id){await axios.delete(`${API}/${id}`);load();}
 return <main><h3>Student Registration</h3><form onSubmit={submit}>
 <input ref={nameRef} placeholder="Student name" required value={form.studentName} onChange={e=>setForm({...form,studentName:e.target.value})}/>
 <input placeholder="Department" value={form.department} onChange={e=>setForm({...form,department:e.target.value})}/>
 <input type="email" placeholder="Email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
 <input type="number" min="0" max="100" placeholder="Marks" required value={form.marks} onChange={e=>setForm({...form,marks:e.target.value})}/>
 <button>Add Student</button></form>
 <button onClick={()=>nameRef.current.focus()}>Focus name input (useRef)</button>
 {error && <p className="error">{error}</p>}{loading?<p>Loading...</p>:students.map(s=><StudentCard key={s.studentId} student={s} onDelete={remove}/>)}
 </main>;
}
function Details(){const {id}=useParams();return <p>Dynamic student route ID: {id}</p>}
function Home(){const auth=useContext(AuthContext);return <h3>Welcome, {auth.user}</h3>}
function About(){return <p>Student Management React practical.</p>}
export default function App(){return <AuthContext.Provider value={{user:'TalentNext Student'}}><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/students" element={<StudentList/>}/><Route path="/students/:id" element={<Details/>}/><Route path="/about" element={<About/>}/></Routes><footer>Wipro TalentNext Lab</footer></AuthContext.Provider>}
