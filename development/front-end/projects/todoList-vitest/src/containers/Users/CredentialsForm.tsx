import { useLocation } from "react-router-dom";

import { SignIn, SignUp } from "./components";

export const CredentialsForm = () => {
  const routePaths = useLocation().pathname.split("/");
  const routePath = routePaths[routePaths.length - 1];

  return <>{routePath === "signin" ? <SignIn /> : <SignUp />}</>;
};
