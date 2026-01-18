import { configureStore, createSlice } from "@reduxjs/toolkit";

import { IState, LoggedUserT, TodoT, UserT } from "../models/types";
import { dateConversor } from "./ultils";

// initialState < initial state of the store >
export const initialState: IState = {
  todoList: [
    {
      id: 1,
      userId: 1,
      timing:"Mar 11, 2024 17:37:25",
      status: "pending",
      title: "This is the first todo and it is a long title for a the first todo",
      message:
        "This is longer message for the first todo, and there is no any other todo messages longer than this one",
    },
    {
      id: 2,
      userId: 1,
      timing: dateConversor(60000000).localeString,
      status: "checked",
      title: "This is the second todo",
      message: "This is a middle message for the second todo",
    },
    {
      id: 3,
      userId: 1,
      timing: dateConversor(120000).localeString,
      status: "checked",
      title: "This is the third todo, and it is a middle title",
      message: "This is a short message",
    },
    {
      id: 4,
      userId: 1,
      timing:"Mar 13, 2024 17:37:25",
      status: "checked",
      title: "Beep",
      message: "beep",
    },
    {
      id: 5,
      userId: 1,
      timing: dateConversor(60000).localeString,
      status: "checked",
      title: "pouca coisa",
      message: "pouca coisa mesmo, e uma tarefa bastante simples",
    }
  ],

  usersList: [
    {
      id: 1,
      name: "Eren Yeager",
      username: "erenJaeger8",
      email: "otita@marley.erwim",
      password: "erenJaeger8",
    },
    {
      id: 2,
      name: "Levi Ackerman",
      username: "leviAckerman8",
      email: "demon@marley.erwim",
      password: "leviAckerman8",
    },
  ],
  loggedUser: {
    id: 0,
    username: "",
  },
};

// slice < reducers and actions >
// todoListSlice
const todoListSlice = createSlice({
  name: "todoList",
  initialState: initialState.todoList,
  reducers: {
    addTodo: (state, action: { payload: TodoT }) => {
      state.push(action.payload);
    },
    toggleTodo: (state, action: { payload: number }) => {
      return state.map((todo) =>
        todo.id === action.payload
          ? {
              ...todo,
              status: todo.status === "checked" ? "pending" : "checked",
            }
          : todo
      );
    },
    removeTodo: (state, action: { payload: number }) => {
      return state.filter((todo) => todo.id !== action.payload);
    },
  },
});

// usersListSlice
const usersListSlice = createSlice({
  name: "usersList",
  initialState: initialState.usersList,
  reducers: {
    signUp: (state, action: { payload: UserT }) => {
      state.push(action.payload);
    },
    removeUser: (state, action: { payload: number }) => {
      return state.filter((user) => user.id !== action.payload);
    },
  },
});

// loggedUserSlice
const loggedUserSlice = createSlice({
  name: "loggedUser",
  initialState: initialState.loggedUser,
  reducers: {
    signIn: (_, action: { payload: LoggedUserT }) => {
      return action.payload;
    },
    signOut: () => {
      return initialState.loggedUser;
    },
  },
});

// configureStore < store >
export const store = configureStore({
  reducer: {
    todoList: todoListSlice.reducer,
    usersList: usersListSlice.reducer,
    loggedUser: loggedUserSlice.reducer,
  },
});
