import { render } from "@testing-library/react";
import { MobileContent } from "..";
import { TableProps } from "../../types";
import userEvent from "@testing-library/user-event";

const mockedProps: Pick<TableProps, "tableHeaders" | "tableRows"> = {
  tableHeaders: {
    gridDisposition: "1fr 1fr 1fr",
    items: ["timing", "title", "status", "message"],
  },
  tableRows: [
    {
      ceil: ["timing cell", "title cell", "status cell", "message cell"],
    },
  ],
};

describe("Table -> MobileContent", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should correctly render the component", () => {
    const { queryByTestId } = render(<MobileContent {...mockedProps} />);

    expect(queryByTestId("mobile-card-content")).toBeInTheDocument();
  });

  it("should render title and shortCaption when the card is closed", () => {
    const { getByText } = render(<MobileContent {...mockedProps} />);

    expect(getByText("title cell")).toBeInTheDocument();
    expect(getByText("status cell")).toBeInTheDocument();
  });

  it("should render the dropdown content when the card is opened", async () => {
    const { getByText, getByRole } = render(<MobileContent {...mockedProps} />);

    const trigger = getByRole("button");
    await userEvent.click(trigger);

    const headers = mockedProps.tableHeaders.items
      .map((header) => header[0].toUpperCase() + header.slice(1))
      .filter((header) => header !== "Status" && header !== "Title");

    const rows = mockedProps.tableRows[0].ceil


    headers.forEach((item) => {
      expect(getByText(item)).toBeInTheDocument();
    });

    rows.forEach((item) => {
      expect(getByText(item as string)).toBeInTheDocument();
    });
  });

  it("should not render the excluded headers", async () => {
    const { queryByText, getByRole } = render(<MobileContent {...mockedProps} />);

    const trigger = getByRole("button");
    await userEvent.click(trigger);

    expect(queryByText("Status")).not.toBeInTheDocument();
    expect(queryByText("Title")).not.toBeInTheDocument();
  });
});
