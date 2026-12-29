import { useEffect, useState } from 'react';
export default function LifecycleDemo(){
 const [count,setCount]=useState(0);
 useEffect(()=>{console.log('mounted / updated',count); return ()=>console.log('cleanup');},[count]);
 return <button onClick={()=>setCount(c=>c+1)}>Count {count}</button>;
}
