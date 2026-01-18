import { useContext } from "react";
import { ApplicationStoreT, StoreActionsEnum } from "../../../stores";
import { ApplicationStore } from "../../../stores/ApplicationStoreContext";
import { FormComponent } from "../../../components/form/FormComponent";
import {
  useGetBiggerTodoId,
  useGetCurrentUser,
  useGetInitialState,
} from "../../../utils/store-hooks";
import {
  genericDataT,
  notifierTodo,
  timingOpt,
} from "../../../utils/store-functions";
import { TodoT } from "../../../stores/todo";

export const TodoForm = () => {
  const { dispatch } = useContext<ApplicationStoreT>(ApplicationStore);

  const biggerTodId = useGetBiggerTodoId();
  const { initialTodo } = useGetInitialState();
  const currentUserId = useGetCurrentUser().id;

  const fieldTypes: { [key: string]: string } = {
    status: "hidden",
    id: "hidden",
    userId: "hidden",
    message: "textarea",
    timing: "number",
    notifierIn: "select",
  };

  const typeField = (key: string): string => {
    return fieldTypes[key] || "text";
  };

  const formFields = Object.entries(initialTodo()).map(([key, value]) => {
    let fieldValue;
    if (key === "id") {
      fieldValue = Number(value) + 1;
    } else if (key === "userId") {
      fieldValue = currentUserId;
    } else {
      fieldValue = value;
    }

    return {
      name: key,
      value: fieldValue,
      type: typeField(key),
    };
  });

  formFields.splice(3, 0, {
    name: "notifierIn",
    value: timingOpt[0].value,
    type: "select",
  });

  const handleSubmit = (data: genericDataT) => {
    const notifierIn = Number(data.notifierIn);

    const timing = Number(data.timing) * notifierIn;

    const todo: TodoT = {
      userId: currentUserId,
      timing: timing,
      status: data.status as "pending",
      id: biggerTodId + 1,
      title: data.title as string,
      message: data.message as string,
    };

    notifierTodo({ todo: todo, notifierIn: timing, dispatch });

    const newTodo = Object.entries(todo)
      .filter(([key]) => key !== "notifierIn")
      .map(([key, value]) => {
        return { name: key, value: value };
      });

    return newTodo;
  };

  return (
    <FormComponent
      formFields={formFields}
      selectOptions={timingOpt}
      callback={handleSubmit}
      title="add new ToDo"
      subtitle="Please, fill the form to add a new ToDo"
      submitAction={StoreActionsEnum.ADD_TODO}
    />
  );
};
