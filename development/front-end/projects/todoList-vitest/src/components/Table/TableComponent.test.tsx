import { render } from "@testing-library/react";
import { TableComponent } from "./TableComponent";
import { TableProps } from "./types";

vi.mock("@/utils", async () => {
  const actual = await vi.importActual("@/utils");
  return {
    ...actual,
    useIsMobile: () => mockedUseIsMobile(),
  };
});

const mockedUseIsMobile = vi.fn().mockReturnValue(false);

const mockedProps: TableProps = {
  title: "Table title",
  tableHeaders: {
    gridDisposition: "1fr 1fr 1fr",
    items: ["timing", "title", "status", "message"],
  },
  tableRows: [
    {
      ceil: ["timing cell", "title cell", "status cell", "message cell"],
    },
  ],
  children: <div>Children</div>,
};

describe("Table -> TableComponent", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render the desktop content when the screen is large", () => {
    const { queryByTestId } = render(<TableComponent {...mockedProps} />);

    expect(queryByTestId("wrapper-desktop-content")).toBeInTheDocument();
  });

  it("should render the title", () => {
    const { queryByText } = render(<TableComponent {...mockedProps} />);

    expect(queryByText("Table title")).toBeInTheDocument();
  });

  it("should render the children", () => {
    const { queryByText } = render(<TableComponent {...mockedProps} />);

    expect(queryByText("Children")).toBeInTheDocument();
  });

  it("should render the mobile content when the screen is small", () => {
    mockedUseIsMobile.mockReturnValue(true);

    const { queryByTestId } = render(<TableComponent {...mockedProps} />);

    expect(queryByTestId("mobile-card-content")).toBeInTheDocument();
    expect(queryByTestId("wrapper-desktop-content")).not.toBeInTheDocument();
  });
});
