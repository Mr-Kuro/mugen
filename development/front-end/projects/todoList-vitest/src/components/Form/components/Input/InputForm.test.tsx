import { render } from "@testing-library/react";
import { InputForm } from "../";
import { InputFormProps } from "../..";
import userEvent from "@testing-library/user-event";

let mockedProps = {} as InputFormProps;

const mockedHandleChange = vi.fn();

describe("FormComponent -> InputForm", () => {
  beforeEach(() => {
    mockedProps = {
      autoFocus: true,
      formField: {
        visible: "visible",
        type: "input",
        valueType: "text",
        name: "Test Input",
        value: "Silva",
      },
      handleChange: () => mockedHandleChange(),
    };
  });
  it("should render the correct placeholder", () => {
    const { queryByPlaceholderText } = render(<InputForm {...mockedProps} />);

    const input = queryByPlaceholderText("type the Test Input");
    expect(input).toBeInTheDocument();
  });

  it("should render input type text input with the correct value", () => {
    const { queryByRole } = render(<InputForm {...mockedProps} />);

    const input = queryByRole("textbox");
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("Silva");
    expect(input).toHaveAttribute("type", "text");
  });

  it("should render input type number input with the correct value", () => {
    mockedProps.formField.value = 123;
    mockedProps.formField.valueType = "number";

    const { queryByRole } = render(<InputForm {...mockedProps} />);

    const input = queryByRole("spinbutton");
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue(123);
  });

  it("should render input type email input with the correct value", () => {
    mockedProps.formField.value = "o.tita@marley.erwin";
    mockedProps.formField.valueType = "email";

    const { queryByRole } = render(<InputForm {...mockedProps} />);

    const input = queryByRole("textbox");

    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("o.tita@marley.erwin");
    expect(input).toHaveAttribute("type", "email");
  });

  it("should render input type password input with the correct value", () => {
    mockedProps.formField.value = "123456";
    mockedProps.formField.valueType = "password";

    const { queryByLabelText } = render(<InputForm {...mockedProps} />);

    const input = queryByLabelText("Test Input");

    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("123456");
    expect(input).toHaveAttribute("type", "password");
  });

  it("should render textarea with the correct value", () => {
    mockedProps.formField.value = "Messagem de teste";
    mockedProps.formField.type = "textarea";

    const { queryByRole } = render(<InputForm {...mockedProps} />);

    const textarea = queryByRole("textbox");

    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveValue("Messagem de teste");
    expect(textarea?.tagName).toBe("TEXTAREA");
  });

  it("should render select with the correct options", () => {
    mockedProps.formField.type = "select";
    mockedProps.formField.value = {
      options: [
        { value: 1, label: "Option 1", selected: false, disabled: false },
        { value: 2, label: "Option 2", selected: true, disabled: false },
        { value: 3, label: "Option 3", selected: false, disabled: true },
      ],
      selected: 1,
    };

    const { queryByRole } = render(<InputForm {...mockedProps} />);

    const select = queryByRole("combobox");

    expect(select).toBeInTheDocument();
    expect(select?.children).toHaveLength(3);

    for (let i = 0; i < 3; i++) {
      expect(select?.children[i].tagName).toBe("OPTION");
      expect(select?.children[i]).toHaveTextContent(`Option ${i + 1}`);
      expect(select?.children[i]).toHaveProperty("selected", i === 1);
      expect(select?.children[i]).toHaveProperty("disabled", i === 2);
    }

    expect(select).toHaveValue("2");
    expect(select).toHaveAttribute("name", "Test Input");
  });

  it("should call handleChange when input changes", async () => {
    const { getByRole } = render(<InputForm {...mockedProps} />);

    const input = getByRole("textbox");

    await userEvent.type(input, "Rose");

    expect(mockedHandleChange).toHaveBeenCalledTimes(4);
  });

  it("should call handleChange when textarea changes", async () => {
    mockedProps.formField.type = "textarea";

    const { getByRole } = render(<InputForm {...mockedProps} />);

    const textarea = getByRole("textbox");

    await userEvent.type(textarea, "Rose");

    expect(mockedHandleChange).toHaveBeenCalled()
  });

  it("should call handleChange when select changes", async () => {
    mockedProps.formField.type = "select";
    mockedProps.formField.value = {
      options: [
        { value: 1, label: "Option 1", selected: false, disabled: false },
        { value: 2, label: "Option 2", selected: true, disabled: false },
        { value: 3, label: "Option 3", selected: false, disabled: true },
      ],
      selected: 2,
    };

    const { getByRole } = render(<InputForm {...mockedProps} />);

    const select = getByRole("combobox");

    await userEvent.selectOptions(select, select.children[0] as HTMLOptionElement);

    expect(mockedHandleChange).toHaveBeenCalled();
  });
});
