import { createContext } from "react";
import { StoreStateT, ApplicationStoreT } from ".";
import { UserT } from "./user";

export const initialState: StoreStateT = {
  todos: [],
  users: [],
  loggedUser: {} as UserT,
};

export const ApplicationStore = createContext<ApplicationStoreT>({
  state: initialState,
  dispatch: () => null,
});
