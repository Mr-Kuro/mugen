import { UserT } from "./types";

export enum UserActionsEnum {
  SIGN_UP = "SIGN_UP",
  SIGN_IN = "SIGN_IN",
  SIGN_OUT = "SIGN_OUT",
}


type Action<T> = {
  type: "SIGN_UP" | "SIGN_IN" | "SIGN_OUT";
  payload: T;
};

interface IUserSignIn extends Action<UserT> {
  type: "SIGN_IN";
}

interface IUserSignUp extends Action<UserT> {
  type: "SIGN_UP";
}

interface IUserSIGNOUT extends Action<undefined> {
  type: "SIGN_OUT";
}

export type UserActionsT =
  | IUserSignIn
  | IUserSIGNOUT
  | IUserSignUp;

  