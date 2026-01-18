import { useContext } from "react";
import { UserT } from "../../../stores/user";
import { ApplicationStore, ApplicationStoreT } from "../../../stores";
import { validateFormFields } from "./validate-form-fields";

export const useValidateUser = () => {
  const userState = useContext<ApplicationStoreT>(ApplicationStore).state.users;

  const execute = (
    formUser: Partial<UserT>,
    responseTo: "signin" | "signup"
  ): string[] | string | false => {
    const formFieldsValidated = validateFormFields(formUser);
    if (formFieldsValidated) {
      return formFieldsValidated;
    }

    const { username, password } = formUser;

    const results = userState.filter((user) => {
      return user.username === username && user.password === password;
    });

    if (results.length && responseTo === "signup") {
      return `User already exists. Please, try again.`;
    }

    if (results.length === 0 && responseTo === "signin") {
      return `User not found. Please, try again.`;
    }

    return false;
  };

  return execute;
};
