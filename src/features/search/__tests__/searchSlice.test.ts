import { searchInitialState } from "../initialState";
import searchReducer, {
  setSearchParams,
  resetSearch,
  setPage,
  setSort,
  setOrder,
  setShowAll,
} from "../searchSlice";
import { OrderBy, SearchFormInputs, SearchState, SortBy } from "../searchTypes";

describe("searchSlice", () => {
  it("should return the initial state", () => {
    expect(searchReducer(undefined, { type: "" })).toEqual(searchInitialState);
  });

  it("should handle setSearchParams", () => {
    const newParams: SearchFormInputs = {
      query: "react",
      searchIn: {
        name: true,
        description: true,
        readme: false,
      },
      advancedSearch: true,
      advancedSearchFields: {
        userName: "facebook",
        organization: "",
        language: ["TypeScript"],
        topic: ["ui", "components"],
        stars: { type: "greaterThan", value: 100 },
        size: { type: "lessThan", value: 1000 },
        created: { type: "after", date: "2022-01-01" },
      },
    };

    const state = searchReducer(searchInitialState, setSearchParams(newParams));

    expect(state.searchBy).toEqual(newParams);
  });

  it("should handle setPage", () => {
    const pageNumber = 5;
    const state = searchReducer(searchInitialState, setPage(pageNumber));

    expect(state.searchResult.currentPage).toBe(pageNumber);
  });

  it("should handle setSort", () => {
    const sortBy: SortBy = "stars";
    const state = searchReducer(searchInitialState, setSort(sortBy));

    expect(state.searchResult.sort).toBe(sortBy);
  });

  it("should handle setOrder", () => {
    const sortOrder: OrderBy = "asc";
    const state = searchReducer(searchInitialState, setOrder(sortOrder));

    expect(state.searchResult.order).toBe(sortOrder);
  });

  it("should handle setShowAll", () => {
    const state = searchReducer(searchInitialState, setShowAll(true));

    expect(state.searchResult.showAll).toBe(true);
  });

  it("should handle resetSearch", () => {
    const modifiedState: SearchState = {
      ...searchInitialState,
      searchResult: { ...searchInitialState.searchResult, currentPage: 5 },
    };

    const state = searchReducer(modifiedState, resetSearch());

    expect(state).toEqual(searchInitialState);
  });
});
