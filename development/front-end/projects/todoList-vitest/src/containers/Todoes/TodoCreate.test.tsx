import { it, describe, vi } from "vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { TodoCreate } from "./";

vi.mock("@/store", async () => {
  const actual = await vi.importActual("@/store");

  return {
    ...actual,
    AppStore: vi
      .fn()
      .mockImplementation((callback) => callback(mockedStoreData())),
  };
});

vi.mock("@/store/hooks", async () => {
  const actual = await vi.importActual("@/store/hooks");
  return {
    ...actual,
    useVerifyTodo: () => ({
      todoExists: mockTodoExists,
    }),
  };
});

vi.mock("@/utils", async () => {
  const actual = await vi.importActual("@/utils");
  return {
    ...actual,
    notifierError: (props: object[]) => notifierError(props),
    notifierSuccess: (process: string) => notifierSuccess(process),
  };
});

const mockedStoreData = () => ({
  store: {
    loggedUser: { id: 1, username: "username" },
    usersList: [{ id: 1, username: "username", password: "password" }],
    todoList: [{ ...existingTodo, timning: new Date().toLocaleString() }],
  },
  actions: {
    ADD_TODO: (props: object) => mockAddTodo(props),
  },
});

const mockAddTodo = vi.fn();
const notifierError = vi.fn();
const notifierSuccess = vi.fn();
const mockTodoExists = vi.fn().mockReturnValue(false);

const existingTodo = {
  id: 1,
  userId: 1,
  timing: "60",
  status: "Pending",
  title: "This is the first todo and it is a long title for a the first todo",
  message:
    "This is longer message for the first todo, and there is no any other todo messages longer than this one",
};

const notExistingTodo = {
  id: 2,
  userId: 1,
  timing: "60",
  status: "Pending",
  title: "This is the second todo",
  message: "This is a middle message for the second todo",
};

describe("TodoCreate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should correctly render the component", () => {
    const { container } = render(<TodoCreate />);

    const form = container.querySelector("form") as HTMLFormElement;
    const inputs = form.querySelectorAll("input");
    const button = form.querySelector("button");

    expect(form).toBeInTheDocument();
    expect(inputs.length).toBeGreaterThan(0);
    inputs.forEach((input) => {
      expect(input).toBeInTheDocument();
    });
    expect(button).toBeInTheDocument();
  });

  it("should correctly convert the timing", async () => {
    const { getByRole } = render(<TodoCreate />);

    const SubmitButton = getByRole("button", { name: /Create/i });

    await userEvent.type(
      getByRole("textbox", { name: /Title/i }),
      notExistingTodo.title
    );

    await userEvent.type(
      getByRole("textbox", { name: /Message/i }),
      notExistingTodo.message
    );

    await userEvent.type(
      getByRole("spinbutton", { name: /Timing/i }),
      notExistingTodo.timing
    );

    await userEvent.click(SubmitButton);

    expect(notifierError).not.toHaveBeenCalled();

    const timing = mockAddTodo.mock.calls[0][0].todo.timing;
    expect(timing).toMatch(/GMT/);
  });

  it("should add todo when the form is submitted with a new todo", async () => {
    const { getByRole } = render(<TodoCreate />);

    const SubmitButton = getByRole("button", { name: /Create/i });

    await userEvent.type(
      getByRole("textbox", { name: /Title/i }),
      notExistingTodo.title
    );

    await userEvent.type(
      getByRole("textbox", { name: /Message/i }),
      notExistingTodo.message
    );

    await userEvent.type(
      getByRole("spinbutton", { name: /Timing/i }),
      notExistingTodo.timing
    );

    await userEvent.type(getByRole("combobox"), new Date().toLocaleString());

    await userEvent.click(SubmitButton);

    expect(mockTodoExists).toHaveBeenCalled();
    expect(mockAddTodo).toHaveBeenCalled();
    expect(notifierSuccess).toHaveBeenCalled();
  });

  it("should call notifierError when the form is submitted with an existing todo", async () => {
    mockTodoExists.mockReturnValue(existingTodo);

    const { getByRole } = render(<TodoCreate />);

    const SubmitButton = getByRole("button", { name: /Create/i });

    await userEvent.type(
      getByRole("textbox", { name: /Title/i }),
      existingTodo.title
    );

    await userEvent.type(
      getByRole("textbox", { name: /Message/i }),
      existingTodo.message
    );

    await userEvent.type(
      getByRole("spinbutton", { name: /Timing/i }),
      existingTodo.timing
    );

    await userEvent.type(getByRole("combobox"), new Date().toLocaleString());

    await userEvent.click(SubmitButton);

    expect(mockTodoExists).toHaveBeenCalled();
    expect(notifierError).toHaveBeenCalled();

    expect(mockAddTodo).not.toHaveBeenCalled();
  });

  it("should call notifierError when the form is submitted with an invalid field", async () => {
    const { getByRole } = render(<TodoCreate />);

    const SubmitButton = getByRole("button", { name: /Create/i });

    await userEvent.type(getByRole("textbox", { name: /Title/i }), "er");

    await userEvent.type(
      getByRole("textbox", { name: /Message/i }),
      notExistingTodo.message
    );

    await userEvent.type(
      getByRole("spinbutton", { name: /Timing/i }),
      notExistingTodo.timing
    );

    await userEvent.click(SubmitButton);

    expect(notifierError).toHaveBeenCalled();
    expect(mockTodoExists).not.toHaveBeenCalled();
    expect(mockAddTodo).not.toHaveBeenCalled();
  });
});
