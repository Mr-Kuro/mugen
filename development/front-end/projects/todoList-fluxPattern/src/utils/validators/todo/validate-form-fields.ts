import { TodoT } from "../../../stores/todo";

// shold return incorrect fields or false
export const validateFormFields = (
  formFields: Partial<TodoT>
): false | string[] => {
  const { title, message, timing } = formFields;
  const titleRegex = /^[a-zA-Z]+$/;
  const messageRegex = /^[a-zA-Z0-9]+$/;
  const timingRegex = /^[0-9]+$/;

  const incorrectFields: string[] = [];

  if (title) {
    if (!titleRegex.test(title)) {
      incorrectFields.push("\nTITLE:\nTitle must contain only letters");
    }
  }

  if (message) {
    if (!messageRegex.test(message)) {
      incorrectFields.push(
        "\nMESSAGE:\nMessage must contain only letters and numbers"
      );
    }
  }

  if (timing) {
    if (!timingRegex.test(String(timing))) {
      incorrectFields.push("\nTIMING:\nTiming must contain only numbers");
    }
  }

  if (incorrectFields.length > 0) {
    return incorrectFields;
  } else {
    return false;
  }
};
