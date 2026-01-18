import { SelectOptionProps } from "@/components/form";
import { store } from "../store";

// todo types
export type TodoT = {
  id: number;
  userId: number;
  status: "checked" | "pending";
  title: string;
  message: string;
  timing: number | string;
};
export type TodoStatusT = TodoT["status"];

// users types
export type UserT = {
  id: number;
  name: string;
  username: string;
  email: string;
  password: string;
};
export type LoggedUserT = Pick<UserT, "id" | "username">;

// DTOs
export type SignUpDTOT = Omit<UserT, "id">;
export type SignInDTOT = Pick<UserT, "username" | "password">;
export type TodoPropsT = TodoT & {
  notifierIn: SelectOptionProps;
};

// state types
export interface IState {
  todoList: TodoT[];
  usersList: UserT[];
  loggedUser: LoggedUserT;
}

// store types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
