import { useReducer } from "react";

import { ApplicationStore } from ".";
import { reducer } from ".";
import { initialState } from ".";

export const StoreContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {


  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <ApplicationStore.Provider value={{ state, dispatch }}>
      {children}
    </ApplicationStore.Provider>
  );
};
