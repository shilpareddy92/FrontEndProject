import { fireEvent, render, screen } from "@testing-library/react";
import Login from "./Login";

// if the userName input is getting rendered
test("userName input is getting rendered", () => {
  render(<Login />);
  const userNameElement = screen.getByPlaceholderText(/username/i);
  expect(userNameElement).toBeInTheDocument();
});

// if the password input is getting renderd
test("password input is getting rendered", () => {
  render(<Login />);
  const passwordElement = screen.getByPlaceholderText(/password/i);
  expect(passwordElement).toBeInTheDocument();
});

// if the the button is getting rendered
test("login button is getting rendered", () => {
  render(<Login />);
  const btnElement = screen.getByTestId("login");
  expect(btnElement).toBeInTheDocument();
});

test("Button is disabled when there is no userName or password data", () => {
  render(<Login />);
  const btnElement = screen.getByTestId("login");
  expect(btnElement).toBeDisabled();
});

// write tests for values -> input change
test("userName input updates on Change", () => {
  render(<Login />);
  const userNameElement = screen.getByPlaceholderText(/UserName/i);
  fireEvent.change(userNameElement, { target: { value: "rishav" } });
  expect(userNameElement.value).toBe("rishav");
});


test("password input updates on Change", () => {
  render(<Login />);
  const passwordElement = screen.getByPlaceholderText(/password/i);
  fireEvent.change(passwordElement, { target: { value: "12345" } });
  expect(passwordElement.value).toBe("12345");
});

test("login button enables when both inputs have values", () => {
  render(<Login />);
  const usernameInput = screen.getByPlaceholderText(/username/i);
  const passwordInput = screen.getByPlaceholderText(/password/i);
  const button = screen.getByTestId("login", { name: /login/i });

  fireEvent.change(usernameInput, { target: { value: "testuser" } });
  fireEvent.change(passwordInput, { target: { value: "password" } });

  expect(button).not.toBeDisabled();
  
});

// test("form submission prevents default", () => {
//   render(<Login />);
//   const form = screen.getByTestId("login-form");
//   const mockPrevent = jest.fn();
//   fireEvent.submit(form, { preventDefault: mockPrevent });
//   expect(mockPrevent).toHaveBeenCalled();
// });

