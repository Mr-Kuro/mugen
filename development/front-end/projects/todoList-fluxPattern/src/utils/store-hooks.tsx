import { useMemo, useContext } from "react";
import { ApplicationStore, ApplicationStoreT } from "../stores";
import { TodoT } from "../stores/todo";
import { UserT } from "../stores/user";

// Types / Interfaces
// code in here...

// Hooks
export const useGetBiggerTodoId = () => {
  const { state } = useContext<ApplicationStoreT>(ApplicationStore);

  const biggerId = useMemo(() => {
    return state.todos.length
      ? state.todos.reduce((prev, curr) => {
          return curr.id > prev.id ? curr : prev;
        }).id
      : 0;
  }, [state.todos]);

  return Number(biggerId);
};

export const useGetBiggerUserId = () => {
  const { state } = useContext<ApplicationStoreT>(ApplicationStore);

  const biggerId = useMemo(() => {
    return state.users.length
      ? state.users.reduce((prev, curr) => {
          return curr.id > prev.id ? curr : prev;
        }).id
      : 0;
  }, [state.users]);

  return Number(biggerId);
};

export const useGetCurrentUser = () => {
  const { state } = useContext<ApplicationStoreT>(ApplicationStore);

  return state.loggedUser;
};

export const useGetInitialState = () => {
  const biggerTodoId = useGetBiggerTodoId();
  const biggerUserId = useGetBiggerUserId();
  const currentUserId = useGetCurrentUser().id;

  const initialTodo = (): TodoT => ({
    userId: currentUserId,
    id: biggerTodoId,
    timing: 0,
    status: "pending",
    title: "",
    message: "",
  });

  const initialUser = (): UserT => ({
    id: biggerUserId,
    name: "",
    username: "",
    email: "",
    password: "",
  });

  return { initialTodo, initialUser };
};

// numero de notificacoes
export const useTodosCount = () => {
  const userId = useGetCurrentUser().id;
  const {
    state: { todos },
  } = useContext<ApplicationStoreT>(ApplicationStore);

  return todos.reduce((prev, curr) => {
    return curr.userId === userId ? prev + 1 : prev;
  }, 0);
};
