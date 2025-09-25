import { fetchRepos } from "../searchThunks";
import * as api from "../../../api/githubApi";
import { searchInitialState } from "../initialState";
import { RootState } from "../../../store";
import { createTestStore } from "../../../testUtils/createTestStore";

jest.mock("../../../api/githubApi");

const mockedSearchRepositories = api.searchRepositories as jest.Mock;
const mockedFetchRepositoryLanguages = api.fetchRepositoryLanguages as jest.Mock;

describe("fetchRepos thunk", () => {
  let store: ReturnType<typeof createTestStore>;

  const initialState = {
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

  beforeEach(() => {
    jest.clearAllMocks();

    store = createTestStore(initialState as RootState);
  });

  it("dispatches fulfilled when API succeeds", async () => {
    mockedSearchRepositories.mockResolvedValueOnce({
      total_count: 1,
      items: [
        {
          id: 1,
          name: "react",
          full_name: "facebook/react",
          owner: { login: "facebook", avatar_url: "", url: "" },
          html_url: "https://github.com/facebook/react",
          description: "A JavaScript library for building user interfaces",
          stargazers_count: 200000,
          watchers_count: 200000,
          forks_count: 40000,
          open_issues_count: 900,
          created_at: "2022-01-01",
          updated_at: "2023-01-01",
          size: 12345,
        },
      ],
    });

    mockedFetchRepositoryLanguages.mockResolvedValueOnce(["JavaScript", "TypeScript"]);

    await store.dispatch(fetchRepos() as any);

    const state = store.getState().search;
    expect(state.searchResult.loading).toBe(false);
    expect(state.searchResult.results).toHaveLength(1);
    expect(state.searchResult.results[0].repoName).toBe("react");
    expect(state.searchResult.results[0].languages).toEqual(["JavaScript", "TypeScript"]);
  });

  it("dispatches rejected when API fails", async () => {
    mockedSearchRepositories.mockRejectedValueOnce(new Error("API failure"));
    mockedFetchRepositoryLanguages.mockResolvedValue([]);

    await store.dispatch(fetchRepos() as any);

    const state = store.getState().search;
    expect(state.searchResult.loading).toBe(false);
    expect(state.searchResult.error).toBe("API failure");
  });
});
