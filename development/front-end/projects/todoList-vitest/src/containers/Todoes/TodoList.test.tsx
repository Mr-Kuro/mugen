import { it, describe, vi } from "vitest";
import { Router, RouterProps } from "react-router-dom";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TodoList } from "./";
import { dateConversor } from "@/utils";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    Link: (props: object) => {
      const { to } = props as { to: string };
      return (
        <a role="link" {...props} onClick={() => mockRouterLink({ to })} />
      );
    },
  };
});

vi.mock("@/store", () => ({
  ...vi.importActual("@/store"),
  AppStore: vi
    .fn()
    .mockImplementation((callback) => callback(mockedStoreData())),
}));

vi.mock("@/store/hooks", async () => {
  const actual = await vi.importActual("@/store/hooks");
  return {
    ...actual,
    useGetTodosPerUser: () => mockedTodosPerUser(),
  };
});

function mockedStoreData() {
  return {
    store: {
      loggedUser: { id: 1, username: "username" },
      todoList: [
        {
          id: 1,
          userId: 1,
          timing: "Mar 11, 2024 17:37:25",
          status: "Pending",
          title:
            "This is the first todo and it is a long title for a the first todo",
          message:
            "This is longer message for the first todo, and there is no any other todo messages longer than this one",
        },
        {
          id: 2,
          userId: 1,
          timing: dateConversor(60000000).localeString,
          status: "Checked",
          title: "This is the second todo",
          message: "This is a middle message for the second todo",
        },
      ],
      usersList: [{ id: 1, username: "username", password: "password" }],
    },
    actions: {
      ADD_TODO: () => mockedAddTodo(),
      REMOVE_TODO: () => mockedRemoveTodo(),
      TOGGLE_TODO: () => mockedToggleTodo(),
    },
  };
}

const mockRouterLink = vi.fn();

const mockedTodosPerUser = vi.fn();

const mockedAddTodo = vi.fn();
const mockedRemoveTodo = vi.fn();
const mockedToggleTodo = vi.fn();

describe("TodoList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedTodosPerUser.mockReturnValue(mockedStoreData().store.todoList);
  });

  it("should render the table when there are todos", () => {
    const { getByRole } = render(<TodoList />);

    expect(getByRole("table")).toBeInTheDocument();
    expect(
      getByRole("heading", { name: /Hello, username!/i })
    ).toBeInTheDocument();
  });

  it("should render currectlly the table headers", () => {
    const { getByRole } = render(<TodoList />);

    const todosAttributes = Object.keys(mockedStoreData().store.todoList[0]);
    const filteredAtt = todosAttributes.filter(
      (key) => key !== "id" && key !== "userId"
    );

    const rowsNames = filteredAtt.map(
      (key) => key.slice(0, 1).toUpperCase() + key.slice(1)
    );
    rowsNames.push("Actions");

    rowsNames.forEach((name) => {
      expect(getByRole("columnheader", { name })).toBeInTheDocument();
    });
  });

  it("should render the todos", () => {
    const { getByText } = render(<TodoList />);

    const todo = mockedStoreData().store.todoList[0];
    expect(getByText(todo.title)).toBeInTheDocument();
    expect(getByText(todo.message)).toBeInTheDocument();
    expect(getByText(todo.status)).toBeInTheDocument();
  });

  it("should toggle todo status when clicking on todo check icon", async () => {
    const { getAllByRole } = render(<TodoList />);

    const ceils = getAllByRole("cell");
    const checkIcon =
      ceils[ceils.length - 1].getElementsByClassName("lucide-check-check")[0];

    await userEvent.click(checkIcon);

    expect(mockedToggleTodo).toHaveBeenCalled();
  });

  it("should remove todo when clicking on todo trash icon", async () => {
    const { container } = render(<TodoList />);

    const checkIcon = container.getElementsByClassName("lucide-trash")[0];

    await userEvent.click(checkIcon);

    expect(mockedRemoveTodo).toHaveBeenCalled();
  });

  it("should render currectlly the status color", () => {
    const { getByRole } = render(<TodoList />);

    const todo1 = getByRole("row", { name: /This is the first todo/i });
    const todo2 = getByRole("row", { name: /This is the second todo/i });

    const statusColor = {
      Pending: "text-amber-500",
      Checked: "text-lime-400",
    };

    expect(todo1.getElementsByClassName(statusColor.Pending)).toBeTruthy();
    expect(todo2.getElementsByClassName(statusColor.Pending)).toBeTruthy();
  });

  it("should render addNewTodo button when there are no todos", () => {
    mockedTodosPerUser.mockReturnValue([]);
    const { getByRole, queryByRole } = render(<TodoList />);

    expect(
      getByRole("heading", { name: /Add a new ToDo/i })
    ).toBeInTheDocument();
    expect(queryByRole("table")).not.toBeInTheDocument();
  });

  it("should navigate to 'todoes/create' when clicking on the addNewTodo button", async () => {
    mockedTodosPerUser.mockReturnValue([]);
    const routerProps = {
      location: "/",
      navigator: {
        createHref: () => "/",
      },
    } as unknown as RouterProps;

    const { getByRole } = render(
      <Router {...routerProps}>
        <TodoList />
      </Router>
    );

    await userEvent.click(getByRole("link", { name: /Add a new ToDo/i }));

    expect(mockRouterLink).toHaveBeenCalledWith({ to: "/todoes/create" });
  });
});
