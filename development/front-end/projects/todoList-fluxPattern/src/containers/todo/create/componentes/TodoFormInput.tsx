import React from "react";
import styles from "./TodoFormInput.module.css";
import { timingOpt } from "../../../../utils/store-functions";

type TodoFormInputProps = {
  inputKey: string;
  value: number | string;
  handleChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
};

export const TodoFormInput = ({
  inputKey,
  value,
  handleChange,
}: TodoFormInputProps) => {
  if (inputKey === "notifier In") {
    return (
      <div className={styles.inputs}>
        <select
          key={inputKey}
          required
          value={value}
          name={inputKey}
          id={inputKey}
          onChange={handleChange}
        >
          {timingOpt.map((opt) => (
            <option disabled={opt.disabled} key={opt.label} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  const inputType = (key: string) => {
    switch (key) {
      case "message":
        return "textarea";
      case "timing":
        return "number";
      case "title":
        return "text";
      default:
        return "text";
    }
  };

  const inputProps = {
    required: true,
    key: inputKey,
    autoFocus: inputKey === "timing" ? true : false,
    type: inputType(inputKey),
    name: inputKey.toLowerCase(),
    placeholder: `type the ${inputKey}`,
    value: value,
    onChange: handleChange,
  };

  return (
    <div className={styles.inputs}>
      <label>{inputKey[0].toUpperCase() + inputKey.slice(1)}</label>
      {inputKey === "message" ? (
        <textarea {...inputProps} />
      ) : (
        <input {...inputProps} />
      )}
    </div>
  );
};
