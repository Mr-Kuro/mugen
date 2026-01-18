import { fireEvent, render } from "@testing-library/react";
import { FormComponent } from "./";
import { FormComponentProps } from "./";
import userEvent from "@testing-library/user-event";

const mockAddTodo = vi.fn();

const mockedProps: FormComponentProps<object> = {
  title: "Create a new todo",
  subtitle: "Fill the form to create a new todo",
  submitAction: mockAddTodo,
  buttonLabel: "Create",
  formFields: [
    {
      visible: "visible",
      type: "input",
      valueType: "text",
      name: "title",
      value: "",
    },
    {
      visible: "visible",
      type: "textarea",
      valueType: "text",
      name: "message",
      value: "",
    },
    {
      visible: "visible",
      type: "select",
      valueType: "number",
      name: "timing",
      value: {
        options: [
          { value: 1, label: "1", selected: false, disabled: false },
          { value: 2, label: "2", selected: false, disabled: false },
          { value: 3, label: "3", selected: false, disabled: false },
        ],
        selected: 1,
      },
    },
  ],
};

describe("FormComponent", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should correctly render the component", () => {
    const { container } = render(<FormComponent {...mockedProps} />);
    const form = container.querySelector("form") as HTMLFormElement;
    const allInputs = form.querySelectorAll("input, select, textarea");
    const submitButton = form.querySelector("button");

    expect(form).toBeInTheDocument();
    expect(allInputs.length).toBe(3);
    allInputs.forEach((input) => {
      expect(input).toBeInTheDocument();
    });
    expect(submitButton).toBeInTheDocument();
  });

  it("should render default submit button when buttonLabel is not provided", () => {
    const { queryByRole } = render(
      <FormComponent {...mockedProps} buttonLabel={undefined} />
    );
    const submitButton = queryByRole("button");

    expect(submitButton).toBeInTheDocument();
    expect(submitButton).toHaveTextContent("Okay");
  });

  it("should call handleChange function when the input value changes", async () => {
    const { getByRole } = render(<FormComponent {...mockedProps} />);
    const titleInput = getByRole("textbox", { name: /Title/i });

    await userEvent.type(titleInput, "New todo");

    expect(titleInput).toHaveValue("New todo");
  });

  it("should call handleChange function when the select value changes", async () => {
    const { getByRole } = render(<FormComponent {...mockedProps} />);
    const selectInput = getByRole("combobox");

    await userEvent.selectOptions(selectInput, "2");

    expect(selectInput).toHaveValue("2");
  });

  it("should call the submitAction function when the form is submitted", async () => {
    const { getByRole } = render(<FormComponent {...mockedProps} />);
    const submitButton = getByRole("button", { name: /Create/i });

    // await userEvent.click(submitButton);
    fireEvent.submit(submitButton);

    expect(mockAddTodo).toHaveBeenCalled();
  });
});
