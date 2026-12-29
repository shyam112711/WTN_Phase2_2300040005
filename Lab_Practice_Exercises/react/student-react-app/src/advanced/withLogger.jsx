import { useEffect } from 'react';
export function withLogger(Wrapped) {
  return function Logged(props) {
    useEffect(() => { console.log(`${Wrapped.name} mounted`); }, []);
    return <Wrapped {...props} />;
  };
}
