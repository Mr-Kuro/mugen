import { render } from "@testing-library/react";
import { UpdatePerSecond } from "./UpdatePerSecond";

let children = 0;
const callback = vi.fn().mockImplementation(() => children++);

describe("UpdatePerSecond", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should correctly render the component", () => {
    const { queryByText } = render(<UpdatePerSecond callback={callback} />);

    expect(queryByText(/0/i)).toBeInTheDocument();
  });

  it("should correctly update the children", async () => {
    vi.clearAllMocks();
    vi.useFakeTimers();

    const { getByText } = render(<UpdatePerSecond callback={callback} />);

    expect(getByText(/1/)).toBeInTheDocument();

    vi.advanceTimersByTime(900);
    expect(callback).not.toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(100);
    expect(callback).toHaveBeenCalledTimes(2);

    expect(getByText(/1/)).toBeInTheDocument();
  });
});
