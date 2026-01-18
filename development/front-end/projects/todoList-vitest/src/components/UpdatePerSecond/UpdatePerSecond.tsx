import { useEffect, useState } from "react";

type UpdatePerSecondProps = {
  callback: () => string;
};

export const UpdatePerSecond = ({ callback }: UpdatePerSecondProps) => {
  const [state, setState] = useState(callback());

  const interval = setInterval(() => {
    setState(callback());
  }, 1000);
  
useEffect(() => {
  return () => clearInterval(interval);
}, [interval]);

  return <>{state}</>;
};
