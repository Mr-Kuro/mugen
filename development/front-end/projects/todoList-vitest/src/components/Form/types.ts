export type FormComponentProps<T> = {
  title: string;
  subtitle: string;
  buttonLabel?: string;
  formFields: FormFieldProps[];
  submitAction: (payload: T) => void;
  children?: React.ReactNode;
  className?: string;
  callback?: (data: T) => boolean | object;
};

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
};

export type InputFormProps = {
  autoFocus: boolean;
  formField: FormFieldProps;
  handleChange: ({
    e: { target },
  }: {
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >;
  }) => void;
};
