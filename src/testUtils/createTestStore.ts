import { configureStore } from "@reduxjs/toolkit";
import reducer from "../features/search/searchSlice";
import { RootState } from "../store";

export function createTestStore(preloadedState?: RootState) {
  return configureStore({
    reducer: { search: reducer },
    preloadedState,
  });
}
