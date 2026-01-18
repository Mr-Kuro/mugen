import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "../models/types";
import { useCallback, useEffect } from "react";
import { TodoActions } from ".";
import { dateConversor } from "./ultils";

// store hooks to use dispatch and selector
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Users

export const useGetBiggestUserId = () => {
  const usersList = useAppSelector((state) => state.usersList);

  return usersList.length
    ? usersList.reduce((acc, user) => (user.id > acc ? user.id : acc), 0)
    : 0;
};

export const useGetLoggedUser = () => {
  return useAppSelector((state) => state.loggedUser);
};

// verify if user
export const useVerifyUser = () => {
  const usersList = useAppSelector((state) => state.usersList);

  const userNameExists = useCallback(
    (username: string) => {
      const user = usersList.find((user) => user.username === username);

      return user ? user : false;
    },
    [usersList]

  );


  const userExistsWithPassword = useCallback(
    (username: string, password: string) => {
      const user = usersList.find(
        (user) => user.username === username && user.password === password
      );

      return user ? user : false;
    },
    [usersList]
  );
  
  return { userNameExists, userExistsWithPassword };
};

// Todos
export const useGetBiggestTodoId = () => {
  const todoList = useAppSelector((state) => state.todoList);

  return todoList.length
    ? todoList.reduce((acc, todo) => (todo.id > acc ? todo.id : acc), 0)
    : 0;
};

export const useGetTodosPerUser = () => {
  const loggedUser = useGetLoggedUser();
  const todoList = useAppSelector((state) => state.todoList);
  return todoList.filter((todo) => todo.userId === loggedUser.id);
};

export const useGetTodosCount = () => {
  const todoList = useGetTodosPerUser();
  return todoList.length;
};

export const useVerifyTodo = () => {
  const todoList = useGetTodosPerUser();

  const todoExists = useCallback(
    (title: string) => {
      const todo = todoList.find((todo) => todo.title === title);

      return todo ? todo : false;
    },
    [todoList]
  );

  return { todoExists };
};

export const useNotifyUser = () => {
  const dispatch = useAppDispatch();
  const todoList = useGetTodosPerUser();
  const now = new Date().getTime();


  const notifyTodoExpired = useCallback(() => {
    console.log("notifyTodoExpired");

    todoList.forEach((todo) => {
      const status = todo.status;

      const convertedTiming = dateConversor(0, todo.timing as string).time;
      const timing = convertedTiming
      const distance = timing - now;

      if (distance < 0 && status === "pending") {
        dispatch({
          type: TodoActions.TOGGLE_TODO,
          payload: todo.id,
        });
        alert(`${todo.title} Todo expired`);
      }
      return todo;
    });

    return false;
  }, [todoList, dispatch, now]);

  useEffect(() => {
    const interval = setInterval(() => {
      notifyTodoExpired();
    }, 1000);

    return () => clearInterval(interval);
  }, [notifyTodoExpired]);
};

