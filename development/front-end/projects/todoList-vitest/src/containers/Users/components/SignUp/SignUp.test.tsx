import { it, describe, vi } from "vitest";
import { Router, RouterProps } from "react-router-dom";
import { fireEvent, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { signUpFormProps } from "../constants";
import { SignUp } from "./SignUp";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockUseNavigate,
    Link: (props: object) => {
      const { to } = props as { to: string };
      return <a {...props} onClick={() => mockRouterLink({ to })} />;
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
      userNameExists: mockUserNameExists,
    }),
  };
});


const routerProps = {
  location: "/",
  navigator: {
    createHref: () => "/",
  },
} as unknown as RouterProps;

// mock functions
const mockUseNavigate = vi.fn();
const mockRouterLink = vi.fn();
const notifierError = vi.fn();
const notifierSuccess = vi.fn();
const mockUserNameExists = vi.fn().mockReturnValue(false);

const { title, subtitle, buttonLabel } = signUpFormProps;

const validUserInfos = {
  name: "ErenYeager",
  email: "otita@marley.erwim",
  username: "erenJaeger8",
  password: "erenJaeger8",
};

const invalidUserInfos = {
  name: "Er",
  email: "eren-eager",
  username: "erenJaeger",
  password: "erenJ",
};

describe("SignUp", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe("Render correctly ", () => {
    it("should render the SignUp component", () => {
      const { getByRole } = render(
        <Router {...routerProps}>
          <SignUp />
        </Router>
      );

      expect(getByRole("heading", { name: title })).toBeInTheDocument();
    });

    it("Should render title, subtitle submit button and link button", () => {
      const { getByRole, getByTestId } = render(
        <Router {...routerProps}>
          <SignUp />
        </Router>
      );

      expect(getByRole("heading", { name: title })).toBeInTheDocument();
      expect(getByRole("heading", { name: subtitle })).toBeInTheDocument();
      expect(getByRole("button", { name: buttonLabel })).toBeInTheDocument();

      expect(getByTestId("redirect-to-signin")).toBeInTheDocument();
    });

    it("should render fields", () => {
      const { getByText, getByRole } = render(
        <Router {...routerProps}>
          <SignUp />
        </Router>
      );

      expect(getByRole("textbox", { name: "Name" })).toBeInTheDocument();
      expect(getByRole("textbox", { name: "Email" })).toBeInTheDocument();
      expect(getByRole("textbox", { name: "Username" })).toBeInTheDocument();

      expect(getByText("Password")).toBeInTheDocument();
    });
  });

  it("should redirect to /signin when click on 'Go to Sign In'", async () => {
    const { getByTestId } = render(
      <Router {...routerProps}>
        <SignUp />
      </Router>
    );

    const elementButton = getByTestId("redirect-to-signin");

    await userEvent.click(elementButton);

    expect(mockRouterLink).toHaveBeenCalledWith({ to: "/signin" });
  });

  it("should not sign up when username or password is not valid", async () => {
    const { getByRole, getByText } = render(
      <Router {...routerProps}>
        <SignUp />
      </Router>
    );

    const elementButton = getByRole("button", { name: buttonLabel });

    await userEvent.type(
      getByRole("textbox", { name: "Name" }),
      invalidUserInfos.name
    );
    await userEvent.type(
      getByRole("textbox", { name: "Email" }),
      invalidUserInfos.email
    );
    await userEvent.type(
      getByRole("textbox", { name: "Username" }),
      invalidUserInfos.username
    );
    await userEvent.type(getByText("Password"), invalidUserInfos.password);

    // await userEvent.click(elementButton);
    await fireEvent.submit(elementButton);

    expect(notifierError).toHaveBeenCalled();
  });

  it("should not sign up when username already exists", async () => {
    mockUserNameExists.mockReturnValue(true);

    const { getByRole, getByText } = render(
      <Router {...routerProps}>
        <SignUp />
      </Router>
    );

    const elementButton = getByRole("button", { name: buttonLabel });

    // get fields
    const nameField = getByRole("textbox", { name: "Name" });
    const emailField = getByRole("textbox", { name: "Email" });
    const usernameField = getByRole("textbox", { name: "Username" });
    const passwordField = getByText("Password");

    // clear fields
    await userEvent.clear(nameField);
    await userEvent.clear(emailField);
    await userEvent.clear(usernameField);

    // fill fields
    await userEvent.type(nameField, validUserInfos.name);
    await userEvent.type(emailField, validUserInfos.email);
    await userEvent.type(usernameField, validUserInfos.username);
    await userEvent.type(passwordField, validUserInfos.password);

    // userEvent.click(elementButton);
    await fireEvent.submit(elementButton);

    expect(notifierError).toHaveBeenCalled();
  });

  it("should sign up when username and password is valid", async () => {
    const { getByRole, getByText } = render(
      <Router {...routerProps}>
        <SignUp />
      </Router>
    );

    const elementButton = getByRole("button", { name: buttonLabel });

    // get fields
    const nameField = getByRole("textbox", { name: "Name" });
    const emailField = getByRole("textbox", { name: "Email" });
    const usernameField = getByRole("textbox", { name: "Username" });
    const passwordField = getByText("Password");

    // clear fields
    await userEvent.clear(nameField);
    await userEvent.clear(emailField);
    await userEvent.clear(usernameField);

    // fill fields
    await userEvent.type(nameField, validUserInfos.name);
    await userEvent.type(emailField, validUserInfos.email);
    await userEvent.type(usernameField, validUserInfos.username);
    await userEvent.type(passwordField, validUserInfos.password);

    // userEvent.click(elementButton);
    await fireEvent.submit(elementButton);

    expect(notifierSuccess).toHaveBeenCalled();
    expect(mockUseNavigate).toHaveBeenCalledWith("/signin");
  });
});
