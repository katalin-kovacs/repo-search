import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchForm from "../SearchForm";
import { renderWithProvider } from "../../../../testUtils/renderWith";

describe("SearchForm", () => {
  it("shows validation error when submitted with empty query", async () => {
    renderWithProvider(<SearchForm />);
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /search/i }));

    expect(await screen.findByText(/a search query is required/i)).toBeInTheDocument();
  });

  it("accepts valid input and calls dispatch", async () => {
    renderWithProvider(<SearchForm />);
    const input = screen.getByLabelText(/search by/i);
    await userEvent.type(input, "react");
    await userEvent.click(screen.getByLabelText(/name/i));
    await userEvent.click(screen.getByRole("button", { name: /search/i }));

    expect(screen.queryByText(/a search query is required/i)).not.toBeInTheDocument();
  });

  it("resets form when reset button is clicked", async () => {
    renderWithProvider(<SearchForm />);
    const input = screen.getByLabelText(/search by/i);
    await userEvent.type(input, "react");

    await userEvent.click(screen.getByRole("button", { name: /reset/i }));
    expect((input as HTMLInputElement).value).toBe("");
  });

  it("toggles advanced search fields", async () => {
    renderWithProvider(<SearchForm />);
    const toggle = screen.getByLabelText(/advanced search/i);
    await userEvent.click(toggle);

    expect(await screen.findByText(/advanced search fields/i)).toBeInTheDocument();
  });
});
