export interface SearchFormInputs {
  query: string;
  searchIn: {
    name: boolean;
    description: boolean;
    readme: boolean;
  };
  advancedSearch: boolean;
  advancedSearchFields?: AdvancedSearchFormInputs;
}

export interface AdvancedSearchFormInputs {
  userName: string;
  organization: string;
  language: string[];
  topic: string[];
  stars: RangeNumberField;
  size: RangeNumberField;
  created: RangeDateField;
}

export interface RangeNumberField {
  type: RangeNumberType;
  value?: number | null;
  min?: number;
  max?: number;
}
export type RangeNumberType = "equal" | "greaterThan" | "lessThan" | "between";

export interface RangeDateField {
  type: RangeDateType;
  date?: string | null;
  min?: string | null;
  max?: string | null;
}

export type RangeDateType = "before" | "onOrBefore" | "after" | "onOrAfter" | "between";

// ---------------------------------------------------------------------------------------------

export interface RepoItem {
  id: number;
  repoName: string;
  fullName: string;
  ownerName: string;
  repoUrl: string;
  avatarURL: string;
  avatarLink: string;
  description: string;
  languages: string[];
  stars: number;
  watchers: number;
  forks: number;
  issues: number;
  created_at: string;
  updated_at: string;
  size: number;
}

export interface SearchResult {
  results: RepoItem[];
  loading: boolean;
  totalCount: number;
  error: string | null;
  notification: string | null;
  currentPage: number;
  perPage: number;
  sort?: SortBy;
  order?: OrderBy;
  showAll: boolean;
}

export type SortBy = "default" | "stars" | "forks";

export type OrderBy = "asc" | "desc";

export interface SearchState {
  searchBy: SearchFormInputs;
  searchResult: SearchResult;
}
