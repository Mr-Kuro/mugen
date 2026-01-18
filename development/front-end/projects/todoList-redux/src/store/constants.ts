import { SelectOptionProps } from "@/components/form";

export enum UserActions {
  REMOVE_USER = "usersList/removeUser",
  SIGN_IN = "loggedUser/signIn",
  SIGN_UP = "usersList/signUp",
  SIGN_OUT = "loggedUser/signOut",
}

export enum TodoActions {
  ADD_TODO = "todoList/addTodo",
  TOGGLE_TODO = "todoList/toggleTodo",
  REMOVE_TODO = "todoList/removeTodo",
}

export const timingOpt: SelectOptionProps = {
  options: [
    { value: 1000, label: "seconds", disabled: false, selected: true },
    { value: 60000, label: "minutes", disabled: false, selected: false },
    { value: 3600000, label: "hours", disabled: false, selected: false },
    { value: 86400000, label: "days", disabled: false, selected: false },
  ],
  selected: 1000,
};