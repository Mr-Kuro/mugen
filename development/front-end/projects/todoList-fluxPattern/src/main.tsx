import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { GateUser } from "./components/routerGate/GateUser.tsx";
import { TodoForm } from "./containers/todo/index.ts";
import { TodoListContainer } from "./containers/todo/index.ts";
import { SignInContainer } from "./containers/user/login/SignInContainer.tsx";
import { SignUpContainer } from "./containers/user/create/SignUpContainer.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: (
      <div>
        <p>
          {"mensagem: Página não encontrada!"}
          <br /> {"status: 404"}
        </p>
      </div>
    ),
    children: [
      {
        path: "/signin",
        element: <SignInContainer />,
      },
      {
        path: "/signup",
        element: <SignUpContainer />,
      },
      {
        path: "/todos",
        element: (
          <GateUser>
            <TodoListContainer />
          </GateUser>
        ),
      },
      {
        path: "/create",
        element: (
          <GateUser>
            <TodoForm />
          </GateUser>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
