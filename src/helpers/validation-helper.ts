import { SearchFormInputs } from "../features/search/searchTypes";

export function validateAtLeastOneChecked(searchIn: SearchFormInputs["searchIn"]) {
  return (
    searchIn.name ||
    searchIn.description ||
    searchIn.readme ||
    "Pick at least one option from the checkboxes above."
  );
}
