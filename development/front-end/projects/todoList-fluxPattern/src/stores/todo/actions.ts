import { TodoT } from ".";

export enum TodoActionsEnum {
  ADD_TODO = "ADD_TODO",
  REMOVE_TODO = "REMOVE_TODO",
  TOGGLE_TODO = "TOGGLE_TODO",
}

type Action<T> = {
  type: "ADD_TODO" | "REMOVE_TODO" | "TOGGLE_TODO";
  payload: T;
};

interface IAddTodo extends Action<TodoT> {
  type: "ADD_TODO";
}

interface IToogleTodo extends Action<number> {
  type: "TOGGLE_TODO";
}

interface IRemoveTodo extends Action<number> {
  type: "REMOVE_TODO";
}

export type TodoActionsT =
  | IAddTodo
  | IRemoveTodo
  | IToogleTodo;
