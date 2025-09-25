import { render } from "@testing-library/react";
import { searchInitialState } from "../features/search/initialState";
import { RootState } from "../store";
import { createTestStore } from "./createTestStore";
import { Provider } from "react-redux";
import { useForm, FormProvider } from "react-hook-form";

interface RenderWithFormProviderOptions {
  defaultValues?: Record<string, any>;
}

const initialTestState = {
  search: {
    ...searchInitialState,
    searchBy: {
      query: "react",
      searchIn: { name: true, description: false, readme: false },
      advancedSearch: false,
    },
    searchResult: {
      results: [],
      loading: false,
      error: null,
      notification: null,
      totalCount: 0,
      currentPage: 1,
      perPage: 10,
      sort: "default",
      order: "desc",
      showAll: false,
    },
  },
};

export function renderWithProvider(ui: React.ReactElement) {
  let store: ReturnType<typeof createTestStore>;

  store = createTestStore(initialTestState as RootState);

  return render(<Provider store={store}>{ui}</Provider>);
}

export function renderWithFormProvider(
  ui: React.ReactElement,
  { defaultValues = {} }: RenderWithFormProviderOptions = {}
) {
  const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const methods = useForm({ defaultValues });
    return <FormProvider {...methods}>{children}</FormProvider>;
  };

  return render(ui, { wrapper: Wrapper });
}
