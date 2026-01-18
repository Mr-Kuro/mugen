import { FormComponent, FormFieldProps } from "@/components/form";
import { TodoDTO, TodoPropsT, TodoT } from "@/models";
import {
  TodoActions,
  timingOpt,
  useGetBiggestTodoId,
  useGetLoggedUser,
  useVerifyTodo,
} from "@/store";
import { dateConversor, notifierError, notifierSuccess } from "@/store/ultils";

export const TodoCreate = () => {
  const { todoExists } = useVerifyTodo();

  const initialState: Record<keyof TodoPropsT, string | number> = {
    id: useGetBiggestTodoId() + 1,
    userId: useGetLoggedUser().id,
    title: "",
    message: "",
    status: "pending",
    timing: 0,
    notifierIn: 0,
  };

  const formFields: FormFieldProps[] = Object.entries(initialState).map(
    ([key, value]) => {
      const type =
        key === "notifierIn"
          ? "select"
          : key === "message"
          ? "textarea"
          : "input";

      const valueType =
        key === "timing" || key === "notifierIn" ? "number" : "text";

      const isVisible = key === "id" || key === "userId" || key === "status";

      return {
        type,
        valueType,
        visible: isVisible ? "hidden" : "visible",
        name: key,
        value: key === "notifierIn" ? timingOpt : value,
      };
    }
  );
  const convertedTiming = (TodoPropsT: TodoPropsT): TodoT => {
    const { timing, notifierIn, ...rest } = TodoPropsT;
    const newDate = dateConversor(
      (notifierIn.selected as number) * (timing as number)
    );
    console.log("newDate", newDate.date);
    console.log("notifierIn", notifierIn.selected);

    return { timing: newDate.localeString, ...rest };
  };

  const verifyData = (data: TodoPropsT) => {
    const errors = new TodoDTO(data).validate();

    if (errors.length) {
      notifierError(errors);
      return true;
    }
    const isExist = todoExists(data.title);

    if (isExist) {
      notifierError(["Todo already exists"]);
      return true;
    }
    
    notifierSuccess("Todo created successfully");

    return convertedTiming(data);
  };

  const templateTitle = "Create a new Todo Item";

  return (
    <div className="flex flex-col items-center justify-center align-middle h-[75dvh]">
      <FormComponent
        title={templateTitle}
        subtitle={`Please, fill the form`}
        buttonLabel={"Create"}
        submitAction={TodoActions.ADD_TODO}
        formFields={formFields}
        callback={(data) => verifyData(data as TodoPropsT)}
      />
    </div>
  );
};
