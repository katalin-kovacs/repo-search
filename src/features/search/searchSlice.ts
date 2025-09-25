import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchRepos } from "./searchThunks";
import { OrderBy, SearchFormInputs, SearchState, SortBy } from "./searchTypes";
import { searchInitialState } from "./initialState";

const searchSlice = createSlice({
  name: "search",
  initialState: searchInitialState,
  reducers: {
    setSearchParams(state, action: PayloadAction<SearchFormInputs>) {
      state.searchBy = action.payload;
    },
    resetSearch: () => searchInitialState,
    setPage: (state: SearchState, action: PayloadAction<number>) => {
      state.searchResult.currentPage = action.payload;
    },
    setSort: (state: SearchState, action: PayloadAction<SortBy>) => {
      state.searchResult.sort = action.payload;
    },
    setOrder: (state: SearchState, action: PayloadAction<OrderBy>) => {
      state.searchResult.order = action.payload;
    },
    setShowAll: (state: SearchState, action: PayloadAction<boolean>) => {
      state.searchResult.showAll = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRepos.pending, (state) => {
        state.searchResult.loading = true;
        state.searchResult.error = null;
      })
      .addCase(fetchRepos.fulfilled, (state, action) => {
        state.searchResult.loading = false;
        state.searchResult.results = action.payload.items;
        state.searchResult.totalCount = action.payload.total_count;
        if (action.payload.total_count === 0)
          state.searchResult.notification = "No results was found with this querry :(";
      })
      .addCase(fetchRepos.rejected, (state, action) => {
        state.searchResult.loading = false;
        state.searchResult.error = action.error.message || "Something went wrong :(";
      });
  },
});

export const { setSearchParams, resetSearch, setPage, setSort, setOrder, setShowAll } =
  searchSlice.actions;
export default searchSlice.reducer;
