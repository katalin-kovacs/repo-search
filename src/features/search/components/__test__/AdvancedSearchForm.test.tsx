import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AdvancedSearchForm from "../AdvancedSearchForm";
import { renderWithFormProvider } from "../../../../testUtils/renderWith";

const defaultValues = {
  advancedSearchFields: {
    userName: "",
    organization: "",
    language: [],
    topic: [],
    stars: { type: "greaterThan", value: null, min: 0, max: 500000 },
    size: { type: "greaterThan", value: null, min: 0, max: 100000 },
    created: {
      type: "onOrBefore",
      date: "2022-01-01",
      min: "2022-01-01",
      max: "2025-01-01",
    },
  },
};

describe("AdvancedSearchForm", () => {
  it("renders all advanced search fields", async () => {
    renderWithFormProvider(<AdvancedSearchForm />, { defaultValues });

    expect(await screen.findByLabelText(/user name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/organization/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/language/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/topic/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/stars/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/size/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/created/i)).toBeInTheDocument();
  });

  it("disables organization when user name is filled", async () => {
    renderWithFormProvider(<AdvancedSearchForm />);
    const user = userEvent.setup();

    const userNameInput = screen.getByLabelText(/user name/i);
    const orgInput = screen.getByLabelText(/organization/i);

    await user.type(userNameInput, "validuser");
    expect(orgInput).toBeDisabled();
  });

  it("disables user name when organization is filled", async () => {
    renderWithFormProvider(<AdvancedSearchForm />);
    const user = userEvent.setup();

    const userNameInput = screen.getByLabelText(/user name/i);
    const orgInput = screen.getByLabelText(/organization/i);

    await user.type(orgInput, "validorg");
    expect(userNameInput).toBeDisabled();
  });
});
