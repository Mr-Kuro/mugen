import { act, renderHook } from "@testing-library/react/";
import { AppStore, initialState } from "./store";
import { TodoT, UserT } from "@/models";

const mockedTodo: TodoT = {
  id: 1,
  userId: 1,
  title: "Test title",
  message: "Test message",
  status: "Pending",
  timing: new Date().toUTCString(),
};

const mockedUser: UserT = {
  id: 100,
  name: "John Doe",
  username: "johnDoe",
  email: "john@doe.johndoe",
  password: "johnDoe123",
};

describe("Store", () => {
  it("should start with the initial state", () => {
    const { result } = renderHook(() => AppStore());

    expect(result.current.store).toEqual(initialState);
  });

  describe("Tests todo actions", () => {
    it("should add a todo", () => {
      const { result } = renderHook(() => AppStore());
      const listLength = result.current.store.todoList.length;

      act(() => {
        result.current.actions.ADD_TODO({
          todo: mockedTodo,
        });
      });

      expect(result.current.store.todoList.length).toBe(listLength + 1);
      expect(result.current.store.todoList).toContain(mockedTodo);
    });

    it("should toggle todo status", () => {
      const { result } = renderHook(() => AppStore());

      act(() => {
        result.current.actions.TOGGLE_TODO({ id: 1 });
      });
      expect(result.current.store.todoList[0].status).toBe("Checked");

      act(() => {
        result.current.actions.TOGGLE_TODO({ id: 1 });
      });
      expect(result.current.store.todoList[0].status).toBe("Pending");
    });

    it("should remove a todo", () => {
      const { result } = renderHook(() => AppStore());
      const todoListLength = result.current.store.todoList.length;
      const todoToRemove = result.current.store.todoList[0];

      act(() => {
        result.current.actions.REMOVE_TODO({ id: todoToRemove.id });
      });

      expect(result.current.store.todoList).not.toContain(todoToRemove);
      expect(result.current.store.todoList.length).toBe(todoListLength - 1);
    });
  });

  describe("Tests user actions", () => {
    it("should sign up", () => {
      const { result } = renderHook(() => AppStore());
      const listLength = result.current.store.usersList.length;

      act(() => {
        result.current.actions.SIGN_UP({
          user: mockedUser,
        });
      });

      expect(result.current.store.usersList.length).toBe(listLength + 1);
      expect(result.current.store.usersList).toContain(mockedUser);
    });

    it("should sign in", () => {
      const { result } = renderHook(() => AppStore());

      act(() => {
        result.current.actions.SIGN_IN({ user: mockedUser });
      });

      expect(result.current.store.loggedUser).toEqual(mockedUser);
    });

    it("should remove a user", () => {
      const { result } = renderHook(() => AppStore());

      const usersListLength = result.current.store.usersList.length;


      act(() => {
        result.current.actions.REMOVE_USER({ id: mockedUser.id });
      });

      expect(result.current.store.usersList).not.toContain(mockedUser);
      expect(result.current.store.usersList.length).toBe(usersListLength - 1);
    });

    it("should sign out", () => {
      const { result } = renderHook(() => AppStore());

      act(() => {
        result.current.actions.SIGN_IN({ user: mockedUser });
      });
      expect(result.current.store.loggedUser).toEqual(mockedUser);

      act(() => {
        result.current.actions.SIGN_OUT(undefined);
      });
      expect(result.current.store.loggedUser).toEqual(initialState.loggedUser);
      expect(result.current.store.loggedUser).not.toEqual(mockedUser);
    });
  });
});
