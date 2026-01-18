import { UserT } from "../../../stores/user";

// shold return incorrect fields or false
export const validateFormFields = (
  formFields: Partial<UserT>
): false | string[] => {
  const { name, username, email, password } = formFields;
  const nameRegex = /^[a-zA-Z]{3,}$/;
  const usernameRegex = /^[a-zA-Z0-9]{3,}$/;
  const emailRegex = /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[A-Za-z]+$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  const incorrectFields: string[] = [];

  if (name) {
    if (!nameRegex.test(name)) {
      incorrectFields.push("\nNAME:\nName must contain only letters and at least 3 characters");
    }
  }

  if (username) {
    if (!usernameRegex.test(username)) {
      incorrectFields.push(
        "\nUSERNAME:\nUsername must contain only letters and numbers and at least 3 characters"
      );
    }
  }

  if (email) {
    if (!emailRegex.test(email)) {
      incorrectFields.push(
        `\nEMAIL:\nEmail must contain only letters, numbers, "@" and "."`
      );
    }
  }

  if (password) {
    if (!passwordRegex.test(password)) {
      incorrectFields.push(
        "\nPASSWORD:\nPassword must contain at least 8 characters, one letter and one number"
      );
    }
  }

  if (incorrectFields.length > 0) {
    return incorrectFields;
  } else {
    return false;
  }
};
