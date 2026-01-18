import { TodoStateI } from ".";
import { TodoActionsT } from ".";
import { TodoActionsEnum } from ".";

export const reducer = (state: TodoStateI, action: TodoActionsT): TodoStateI => {
  switch (action.type) {
    case TodoActionsEnum.ADD_TODO:
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };
    case TodoActionsEnum.REMOVE_TODO:
      return {
        ...state,
        todos: state.todos.filter(
          (curr) => curr.id !== action.payload
        ),
      };
    case TodoActionsEnum.TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map((todo) => {
          if (todo.id === action.payload) {
            return {
              ...todo,
              status: todo.status === "checked" ? "pending" : "checked",
            };
          }
          return todo;
        }),
      };
    default:
      console.error("Action not supported");
      return state;
  }
};
