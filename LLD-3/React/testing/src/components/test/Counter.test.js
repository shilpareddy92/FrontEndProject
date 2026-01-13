import { fireEvent, render, screen } from "@testing-library/react";
import Counter from "../Counter";
/*render loads the function
fireEvent clicks a button in background
finally we are checking if the value of count is changed, 
to test the functionality of component if its working as expected */
describe("Counter Component", () => {
  test("initial state check", () => {
    //rendering of component in isloation
    render(<Counter />);

    // selection/getting the values from virtual DOM
    const counterText = screen.getByText("Count is 0");
    const plusText = screen.getByText("+");
    const minusText = screen.getByText("-");

    // verifying
    expect(counterText).toBeInTheDocument();
    expect(plusText).toBeInTheDocument();
    expect(minusText).toBeInTheDocument();
  });

  test("inc by 1", () => {
    //rendering of component in isloation
    render(<Counter />);

    // selection/getting the values from virtual DOM
    const plusText = screen.getByText("+");
    fireEvent.click(plusText);
    const isOnePresent = screen.getByText("Count is 1");

    // verifying
    expect(isOnePresent).toBeInTheDocument();
  });

  test("dec by 1", () => {
    //rendering of component in isloation
    render(<Counter />);

    // selection/getting the values from virtual DOM
    const minusText = screen.getByText("-");
    fireEvent.click(minusText);

    const isMinusOnePresent = screen.getByText("Count is -1");

    // verifying
    expect(isMinusOnePresent).toBeInTheDocument();
  });

  test("snapshot for counter", () => {
    //render component as fragment
    const { asFragment } = render(<Counter />);
    expect(asFragment()).toMatchSnapshot();
  });
});
