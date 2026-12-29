import { useState } from 'react';
export default function MarksCalculator(){
 const [values,setValues]=useState(['','','']);
 const nums=values.map(v=>Number(v||0));
 const total=nums.reduce((a,b)=>a+b,0), average=total/3;
 return <section><h3>Marks calculator</h3>
 {values.map((v,i)=><input key={i} type="number" min="0" max="100" value={v}
 onChange={e=>setValues(values.map((x,j)=>i===j?e.target.value:x))} placeholder={`Subject ${i+1}`} />)}
 <p>Total: {total}</p><p>Average: {average.toFixed(2)}</p>
 <p>{values.some(v=>v==='')?'Enter all marks':nums.every(n=>n>=40)?'PASS':'FAIL'}</p></section>;
}
