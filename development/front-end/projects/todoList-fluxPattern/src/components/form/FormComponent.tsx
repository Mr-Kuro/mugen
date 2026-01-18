import { Button } from "@/components/ui/button"
import React, { useContext, useState } from "react";
import styles from "./FormComponent.module.css";
import { InputFormComponent } from "./FormFieldsComponent";
import {
  ApplicationStore,
  ApplicationStoreT,
  StoreActionsT,
} from "../../stores";
import { genericDataT } from "../../utils/store-functions";

type FormComponentProps = {
  title: string;
  subtitle: string;
  formFields: genericDataT[];
  selectOptions?: { label: string; value: string | number }[];
  submitAction?: StoreActionsT["type"];
  callback?: (data: genericDataT) => genericDataT[] | boolean;
  children?: React.ReactNode;
};

export const FormComponent = ({
  title,
  subtitle,
  children,
  submitAction,
  formFields,
  selectOptions,
  callback,
}: FormComponentProps) => {
  const { dispatch } = useContext<ApplicationStoreT>(ApplicationStore);

  const initialPayload = formFields.filter((field) => field.type !== "hidden")
    .length
    ? formFields.reduce(
        (prev, curr) => ({
          ...prev,
          [curr.name as unknown as string]: curr.value,
        }),
        {}
      )
    : {};

  const [payload, setPayload] = useState<genericDataT>(initialPayload);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newFieldOrInterrupt = callback && callback(payload);
    if (newFieldOrInterrupt === true) {
      return;
    }

    let newPayload = {
      ...payload,
    } as genericDataT;

    if (typeof newFieldOrInterrupt === "object") {
      newPayload = {
        ...newFieldOrInterrupt.reduce(
          (prev, curr) => ({
            ...prev,
            [curr.name as unknown as string]: curr.value,
          }),
          {}
        ),
      };
    }


    dispatch({ type: submitAction, payload: newPayload } as StoreActionsT);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const element = e.target;

    const newValue =
      element.type === "number" ? Number(element.value) : element.value;

    setPayload({
      ...payload,
      [element.name]: newValue,
    });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3>{title}</h3>
      <h5>{subtitle}</h5>
      <div className={styles.form_inputs}>
        {children ??
          formFields.map(
            (key, index) =>
              key.type !== "hidden" && (
                <InputFormComponent
                  key={key.name as unknown as string}
                  autoFocus={index === 0}
                  inputKey={key.name as unknown as string}
                  inputType={key.type as unknown as string}
                  inputValue={payload[key.name as unknown as string]}
                  selectOptions={selectOptions}
                  handleChange={handleChange}
                />
              )
          )}
      </div>

      {/* <button className={styles.submitButton} type="submit">
        Adicionar
      </button> */}
      <Button >Adicionar</Button>
    </form>
  );
};
