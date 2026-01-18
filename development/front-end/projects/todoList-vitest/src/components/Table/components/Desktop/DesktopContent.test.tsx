import { render } from "@testing-library/react";
import { DesktopContent } from "..";
import { TableProps } from "../../types";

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

describe("Table -> DesktopContent", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should correctly render the component", () => {
    const { queryByTestId } = render(<DesktopContent {...mockedProps} />);

    expect(queryByTestId("wrapper-desktop-content")).toBeInTheDocument();
  });

  it("should render the headers", () => {
    const { getByText } = render(<DesktopContent {...mockedProps} />);

    mockedProps.tableHeaders.items.forEach((item) => {
      expect(
        getByText(item[0].toUpperCase() + item.slice(1))
      ).toBeInTheDocument();
    });
  });

  it("should render the rows", () => {
    const { getByText } = render(<DesktopContent {...mockedProps} />);

    mockedProps.tableRows[0].ceil.forEach((item) => {
      expect(getByText(item as string)).toBeInTheDocument();
    });
  });
});
