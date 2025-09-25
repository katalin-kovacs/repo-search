import { SearchFormInputs, SearchResult } from "../features/search/searchTypes";
import dateRange from "../helpers/date-range-helper";
import numericRange from "../helpers/numeric-range-helper";

export function buildSearchQuery(searchBy: SearchFormInputs, searchResult: SearchResult) {
  const { query, searchIn, advancedSearch, advancedSearchFields } = searchBy;
  const { currentPage, perPage, sort, order } = searchResult;

  let q = query.trim();

  // simple search fields
  const searchInFields: string[] = [];
  if (searchIn.name) searchInFields.push("name");
  if (searchIn.description) searchInFields.push("description");
  if (searchIn.readme) searchInFields.push("readme");

  if (searchInFields.length > 0) {
    q += ` in:${searchInFields.join(",")}`;
  }

  // advanced search fields
  if (advancedSearch && advancedSearchFields) {
    const { userName, organization, language, topic, stars, size, created } = advancedSearchFields;

    const hasAdvancedFilter =
      !!userName ||
      !!organization ||
      (language && language.length > 0) ||
      (topic && topic.length > 0) ||
      !!stars?.type ||
      !!size?.type ||
      !!created?.type;

    if (hasAdvancedFilter) {
      // TODO: validating the username and org with a separate API call before submitting --> user should not be able to submit queries that will always fail
      if (userName) q += ` user:${userName}`;
      if (organization) q += `org:${organization}`;

      if (language && language.length > 0)
        q += language.map((lang) => ` language:${lang}`).join("");
      if (topic && topic.length > 0) q += topic.map((t) => ` topic:${t}`).join("");

      q += numericRange("stars", stars);
      q += numericRange("size", size);
      q += dateRange("created", created);
    }
  }

  const params: Record<string, string | number> = {
    q: q.trim(),
    page: currentPage,
    per_page: perPage,
  };

  // sort and ordering
  if (sort && sort !== "default") params.sort = sort;
  if (order) params.order = order;

  return params;
}
