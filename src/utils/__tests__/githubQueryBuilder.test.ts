import { SearchFormInputs, SearchResult } from "../../features/search/searchTypes";
import { buildSearchQuery } from "../githubQueryBuilder";

describe("buildSearchQuery", () => {
  const baseSearchResult = {
    results: [],
    loading: false,
    totalCount: 0,
    error: null,
    notification: null,
    currentPage: 2,
    perPage: 15,
    sort: undefined,
    order: undefined,
    showAll: false,
  };

  test("builds simple query with no searchIn or advanced search", () => {
    const searchBy = {
      query: "react",
      searchIn: { name: false, description: false, readme: false },
      advancedSearch: false,
    };

    const result = buildSearchQuery(searchBy, baseSearchResult);
    expect(result).toEqual({
      q: "react",
      page: 2,
      per_page: 15,
    });
  });

  test("appends searchIn fields correctly", () => {
    const searchBy = {
      query: "redux",
      searchIn: { name: true, description: false, readme: true },
      advancedSearch: false,
    };

    const result = buildSearchQuery(searchBy, baseSearchResult);
    expect(result.q).toBe("redux in:name,readme");
  });

  test("builds query with advanced search fields", () => {
    const searchBy: SearchFormInputs = {
      query: "graphql",
      searchIn: { name: false, description: true, readme: false },
      advancedSearch: true,
      advancedSearchFields: {
        userName: "johndoe",
        organization: "openai",
        language: ["js", "ts"],
        topic: ["api"],
        stars: { type: "greaterThan", value: 100 },
        size: { type: "lessThan", value: 5000 },
        created: { type: "after", date: "2022-01-01" },
      },
    };

    const result = buildSearchQuery(searchBy, baseSearchResult);

    expect(result.q).toContain("graphql in:description");
    expect(result.q).toContain("user:johndoe");
    expect(result.q).toContain("org:openai");
    expect(result.q).toContain("language:js");
    expect(result.q).toContain("language:ts");
    expect(result.q).toContain("topic:api");
    expect(result.q).toContain("stars:>100");
    expect(result.q).toContain("size:<5000");
    expect(result.q).toMatch(/created:>2022-01-01/);
  });

  test("includes sort and order when provided", () => {
    const searchBy = {
      query: "node",
      searchIn: { name: false, description: false, readme: false },
      advancedSearch: false,
    };

    const searchResult: SearchResult = {
      ...baseSearchResult,
      sort: "stars",
      order: "desc",
    };

    const result = buildSearchQuery(searchBy, searchResult);
    expect(result.sort).toBe("stars");
    expect(result.order).toBe("desc");
  });

  test("does not include sort if default", () => {
    const searchBy = {
      query: "vue",
      searchIn: { name: false, description: false, readme: false },
      advancedSearch: false,
    };

    const searchResult: SearchResult = {
      ...baseSearchResult,
      sort: "default",
      order: "asc",
    };

    const result = buildSearchQuery(searchBy, searchResult);
    expect(result.sort).toBeUndefined();
    expect(result.order).toBe("asc");
  });

  test("trims query and combined parameters", () => {
    const searchBy = {
      query: "  angular  ",
      searchIn: { name: true, description: true, readme: true },
      advancedSearch: false,
    };

    const result = buildSearchQuery(searchBy, baseSearchResult);
    expect(result.q).toBe("angular in:name,description,readme");
  });
});
