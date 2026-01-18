import { describe, it, vi, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

import { Router, RouterProps } from "react-router-dom";

import { SignIn } from "..";
import { signInFormProps } from "../constants";
import userEvent from "@testing-library/user-event";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => useNavigate,
    Link: (props: object) => {
      const { to } = props as { to: string };
      return <a {...props} onClick={() => routerLink({ to })} />;
    },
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

vi.mock("@/store/hooks", async () => {
  const actual = await vi.importActual("@/store/hooks");
  const verifyUser = actual.useVerifyUser as () => object;
  return {
    ...actual,
    useVerifyUser: () => ({
      ...verifyUser(),
      userExistsWithPassword: userExistsWithPassword,
    }),
  };
});

const notifierError = vi.fn();
const notifierSuccess = vi.fn();
const useNavigate = vi.fn();
const routerLink = vi.fn();

const LoginInfos = {
  username: "erenJaeger8",
  password: "erenJaeger8",
};

const userExistsWithPassword = vi.fn().mockReturnValue(LoginInfos);

const routerProps = {
  location: "/",
  navigator: {
    navigate: useNavigate,
    createHref: () => "/",
  },
} as unknown as RouterProps;

const { title, subtitle, buttonLabel } = signInFormProps;

describe("SignIn", () => {
  describe("Should render correctly", () => {
    beforeEach(() => {
      vi.clearAllMocks();

      render(
        <Router {...routerProps}>
          <SignIn />
        </Router>
      );
    });

    it("should render correctly title, subtitle, button and link", () => {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();

      expect(screen.getByText(subtitle)).toBeInTheDocument();

      expect(
        screen.getByRole("button", { name: buttonLabel })
      ).toBeInTheDocument();

      expect(screen.getByTestId("redirect-to-signup")).toBeInTheDocument();
    });

    it("should redirect to /signup when click on 'Go to Sign Up'", async () => {
      const elementButton = screen.getByTestId("redirect-to-signup");
      await userEvent.click(elementButton);

      expect(routerLink).toHaveBeenCalledWith({ to: "/signup" });
    });
  });

  describe("Should test login flux", () => {
    it("should not login when username or password is not valid", async () => {
      render(
        <Router {...routerProps}>
          <SignIn />
        </Router>
      );
      const elementButton = screen.getByRole("button", { name: buttonLabel });

      await fireEvent.submit(elementButton);

      expect(notifierError).toHaveBeenCalled();
    });

    it("should login when username and password is valid", async () => {
      render(
        <Router {...routerProps}>
          <SignIn />
        </Router>
      );
      await userEvent.type(
        screen.getByRole("textbox", { name: "Username" }),
        LoginInfos.username
      );

      await userEvent.type(screen.getByText("Password"), LoginInfos.password);

      const elementButton = screen.getByRole("button", { name: buttonLabel });
      await fireEvent.submit(elementButton);

      expect(notifierSuccess).toHaveBeenCalledWith("User signed in");
      expect(useNavigate).toHaveBeenCalledWith("/");
    });

    it("should not login when user does not exists", async () => {
      render(
        <Router {...routerProps}>
          <SignIn />
        </Router>
      );
      userExistsWithPassword.mockReturnValue(false);
      await userEvent.type(
        screen.getByRole("textbox", { name: "Username" }),
        LoginInfos.username
      );

      await userEvent.type(screen.getByText("Password"), LoginInfos.password);

      const elementButton = screen.getByRole("button", { name: buttonLabel });
      await fireEvent.submit(elementButton);

      expect(notifierError).toHaveBeenCalledWith(["User does not exists"]);
    });

    it("should login when user exists", async () => {
      render(
        <Router {...routerProps}>
          <SignIn />
        </Router>
      );
      await userEvent.type(
        screen.getByRole("textbox", { name: "Username" }),
        LoginInfos.username
      );

      await userEvent.type(screen.getByText("Password"), LoginInfos.password);

      const elementButton = screen.getByRole("button", { name: buttonLabel });

      await fireEvent.submit(elementButton);

      expect(userExistsWithPassword).toHaveBeenCalledWith(
        LoginInfos.username,
        LoginInfos.password
      );

      expect(notifierSuccess).toHaveBeenCalledWith("User signed in");
      expect(useNavigate).toHaveBeenCalledWith("/");
    });
  });
});
