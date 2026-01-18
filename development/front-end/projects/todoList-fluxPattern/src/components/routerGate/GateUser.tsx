import React, { useContext } from "react";
import { ApplicationStore } from "../../stores";
import { Navigate } from "react-router-dom";

export const GateUser = ({children}: {children: React.ReactNode}) => {
  const loggedUser = useContext(ApplicationStore).state.loggedUser;

  if (!loggedUser.id) {
    return <Navigate to="/signin" />;
  }

  return <>{children}</>;
};
