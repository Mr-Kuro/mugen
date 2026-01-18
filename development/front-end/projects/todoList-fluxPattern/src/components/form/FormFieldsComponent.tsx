import React from "react";
import styles from "./FormFieldsComponent.module.css";
import { genericDataT } from "../../utils/store-functions";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

type InputFormComponentProps = {
  autoFocus: boolean;
  inputKey: string;
  inputType: string;
  inputValue: genericDataT["value"];
  selectOptions?: { label: string; value: string | number }[];
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
};

export const InputFormComponent = ({
  autoFocus,
  inputKey,
  inputType,
  inputValue,
  selectOptions,
  handleChange,
}: InputFormComponentProps) => {
  const fieldProps = {
    required: true,
    id: inputKey,
    key: inputKey,
    autoFocus,
    type: inputType,
    name: inputKey.toLowerCase(),
    placeholder: `type the ${inputKey}`,
    value: inputValue as string | number,
    onChange: handleChange,
  };

  if (selectOptions && inputType === "select") {
    return (
      <div className={styles.fields}>
        <select
          required
          value={inputValue as string | number}
          name={inputKey}
          id={inputKey}
          onChange={handleChange}
        >
          {selectOptions.map((opt) => (
            <option key={opt.label} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  const labelName = inputKey.replace(/^\w/, (c) => c.toUpperCase());

  return inputType === "textarea" ? (
    <div className={styles.fields}>
      <label htmlFor={inputKey}>{labelName}</label>
      <textarea {...fieldProps} />
    </div>
  ) : (
    <div className={styles.fields}>
      <Label htmlFor={inputKey}>{labelName}</Label>
      <Input {...fieldProps} />
    </div>
  );
};
