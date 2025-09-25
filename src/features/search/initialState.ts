import {
  AdvancedSearchFormInputs,
  SearchFormInputs,
  SearchResult,
  SearchState,
} from "./searchTypes";

export const sizeMaxValue = 100000;
export const sizeStep = 10000;
export const starsMaxValue = 500000;
export const starsStep = 50000;

export const advancedSearchFieldsInitialState: AdvancedSearchFormInputs = {
  userName: "",
  organization: "",
  language: [],
  topic: [],
  stars: {
    type: "greaterThan",
    value: null,
    min: 0,
    max: starsMaxValue,
  },
  size: {
    type: "greaterThan",
    value: null,
    min: 0,
    max: sizeMaxValue,
  },
  created: {
    type: "onOrBefore",
    date: "2022-01-01",
    min: "2022-01-01",
    max: "2025-01-01",
  },
};

export const searchFormInputsInitialState: SearchFormInputs = {
  query: "",
  searchIn: {
    name: true,
    description: false,
    readme: false,
  },
  advancedSearch: false,
  advancedSearchFields: advancedSearchFieldsInitialState,
};

const searchResultInitialState: SearchResult = {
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
};

export const searchInitialState: SearchState = {
  searchBy: searchFormInputsInitialState,
  searchResult: searchResultInitialState,
};
