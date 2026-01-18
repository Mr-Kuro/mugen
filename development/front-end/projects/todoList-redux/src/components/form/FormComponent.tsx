import { useEffect, useState } from "react";

import { TodoActions, UserActions, useAppDispatch } from "../../store";
import { InputFormComponent } from ".";
import { Button } from "../ui/button";

export type SelectOptionProps = {
  options: {
    value: number;
    label: string;
    selected: boolean;
    disabled: boolean;
  }[];
  selected: string | number;
};

export type FormFieldProps = {
  type: "input" | "textarea" | "select";
  valueType: "text" | "number" | "email" | "password";
  visible: "hidden" | "visible";
  name: string;
  value: string | number | SelectOptionProps;
  // we stopped in here we try to make the value to be usable for the select input
};

type FormComponentProps = {
  title: string;
  subtitle: string;
  buttonLabel?: string;
  formFields: FormFieldProps[];
  submitAction: TodoActions | UserActions;
  children?: React.ReactNode;
  classname?: string;
  callback?: (data: {
    [key: string]: string | number | object;
  }) => boolean | object;
};

export const FormComponent = ({
  title,
  subtitle,
  submitAction,
  buttonLabel,
  formFields,
  children,
  classname,
  callback,
}: FormComponentProps) => {
  const [formState, setFormState] = useState<FormFieldProps[]>(formFields);

  useEffect(() => {
    setFormState(formFields);
  }, [formFields]);

  const dispatch = useAppDispatch();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    let newPayload = formState.reduce(
      (prev, curr) => ({
        ...prev,
        [curr.name as unknown as string]: curr.value,
      }),
      {}
    );

    if (callback) {
      const modifiedPayload = callback(newPayload);
      if (modifiedPayload === true) {
        return;
      }

      if (typeof modifiedPayload === "object") {
        console.log(modifiedPayload);
        newPayload = modifiedPayload;
      }
    }

    // console.log(newPayload);

    dispatch({
      type: submitAction,
      payload: newPayload,
    });
  };

  const handleChange = ({
    e: { target },
  }: {
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >;
  }) => {
    if (target.type === "select-one") {
      console.log("select input");
      console.log(target.value, target.name, target.type);
      console.log(formState);

      const selected = Number(target.value);

      setFormState((prev) =>
        prev.map((field) =>
          field.name === target.name
            ? {
                ...field,
                value: { ...(field.value as SelectOptionProps), selected },
              }
            : field
        )
      );
    } else {
      console.log("formComponent: " + "we are in the input");
      console.log(target.value, target.name, target.type);
      setFormState((prev) =>
        prev.map((field) =>
          field.name === target.name ? { ...field, value: target.value } : field
        )
      );
    }
  };

  return (
    <form
      className={`flex flex-col flex-wrap justify-center items-center w-[95vw] md:w-[25rem] p-4 m-4 bg-gray-100 rounded-md ${
        classname ?? ""
      }`}
      onSubmit={handleSubmit}
    >
      <h3>{title}</h3>
      <h5 className="text-center m-2 text-gray-500">{subtitle}</h5>
      <div className="m-2">
        {children ??
          formState.map(
            (field, index) =>
              field.visible !== "hidden" && (
                <InputFormComponent
                  key={field.name as unknown as string}
                  autoFocus={index === 0}
                  formField={field}
                  handleChange={handleChange}
                />
              )
          )}
      </div>

      {<Button type="submit">{buttonLabel ?? "Okay"}</Button>}
    </form>
  );
};
