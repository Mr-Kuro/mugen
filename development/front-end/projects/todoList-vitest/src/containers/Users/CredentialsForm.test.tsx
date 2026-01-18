import { describe, it, vi, expect } from "vitest";
import { render, screen } from "@testing-library/react";

import { CredentialsForm } from "./";
import { Router, RouterProps } from "react-router-dom";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useLocation: () => useLocation(),
  };
});

const routerProps = {
  location: "/",
  navigator: {
    navigate: vi.fn(),
    createHref: () => "/",
  },
} as unknown as RouterProps;

const mockedLocation = { pathname: "/signin" };
const useLocation = vi.fn();

enum testText {
  SIGN_IN = "Sign In",
  SIGN_UP = "Sign Up",
}

describe("CredentialsForm", () => {
  it("should render SignIn component", () => {
    useLocation.mockReturnValue(mockedLocation);
    render(
      <Router {...routerProps}>
        <CredentialsForm />
      </Router>
    );

    const signIn = screen.getByRole("heading", { name: testText.SIGN_IN });
    expect(signIn).toBeInTheDocument();

    const signUp = screen.queryByRole("heading", { name: testText.SIGN_UP });
    expect(signUp).not.toBeInTheDocument();
  });

  it("should render SignUp component", () => {
    mockedLocation.pathname = "/signup";
    useLocation.mockReturnValue(mockedLocation);
    render(
      <Router {...routerProps}>
        <CredentialsForm />
      </Router>
    );

    const signUp = screen.getByRole("heading", { name: testText.SIGN_UP });
    expect(signUp).toBeInTheDocument();

    const signIn = screen.queryByRole("heading", { name: testText.SIGN_IN });
    expect(signIn).not.toBeInTheDocument();
  });
});
