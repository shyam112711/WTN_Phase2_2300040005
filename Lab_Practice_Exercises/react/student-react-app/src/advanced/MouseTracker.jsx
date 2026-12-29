import { useState } from 'react';
export default function MouseTracker({ render }) {
  const [point, setPoint] = useState({x:0,y:0});
  return <div onMouseMove={e=>setPoint({x:e.clientX,y:e.clientY})} style={{minHeight:100}}>
    {render(point)}
  </div>;
}
// Example: <MouseTracker render={({x,y}) => <p>{x}, {y}</p>} />
