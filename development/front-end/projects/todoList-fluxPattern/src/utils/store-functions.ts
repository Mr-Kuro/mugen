import { Dispatch } from "react";
import { StoreActionsT, StoreActionsEnum } from "../stores";
import { TodoT } from "../stores/todo";
import { UserT } from "../stores/user";

// Types / Interfaces
type notifierTodoT = {
  todo: TodoT;
  notifierIn: number;
  dispatch: Dispatch<StoreActionsT>;
};

export type genericDataT = {
  [key: string]:
    | string
    | number
    | { name: string; value: string | number; type: string }
    | TodoT
    | UserT;
};

// Constants
export const timingOpt = [
  // { value: 0, label: "select the time", selected: true, disabled: true },
  { value: 1000, label: "seconds", selected: true, disabled: false },
  { value: 60000, label: "minutes", selected: false, disabled: false },
  { value: 3600000, label: "hours", selected: false, disabled: false },
  { value: 86400000, label: "days", selected: false, disabled: false },
];

// Functions
export const notifierTodo = ({ todo, notifierIn, dispatch }: notifierTodoT) => {
  const audioElement = document.getElementById("audio") as HTMLAudioElement;

  setTimeout(() => {
    audioElement.play();

    alert(todo.title + "\n" + todo.message);

    dispatch({
      type: StoreActionsEnum.REMOVE_TODO,
      payload: todo.id,
    });
  }, notifierIn);
};

// testando setInterval
// setInterval(() => {
//   console.log(
//     new Date().toLocaleTimeString("pt-BR")
//   );
// }, 1000);
