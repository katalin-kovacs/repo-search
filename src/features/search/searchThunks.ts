import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchRepositoryLanguages, searchRepositories } from "../../api/githubApi";
import { RootState } from "../../store";
import { buildSearchQuery } from "../../utils/githubQueryBuilder";

export const fetchRepos = createAsyncThunk("search/fetchRepos", async (_, { getState }) => {
  const state = getState() as RootState;

  const { searchBy, searchResult } = state.search;
  const params = buildSearchQuery(searchBy, searchResult);

  const result = await searchRepositories(params);

  const itemsWithLanguages = await Promise.all(
    result.items.map(async (item: any) => {
      const languages = await fetchRepositoryLanguages(item.owner.login, item.name).catch(() => []);
      return {
        id: item.id,
        repoName: item.name,
        fullName: item.full_name,
        ownerName: item.owner?.login ?? "",
        repoUrl: item.html_url,
        avatarURL: item.owner?.avatar_url ?? "",
        avatarLink: item.owner?.url,
        description: item.description ?? "",
        languages: languages || [],
        stars: item.stargazers_count ?? 0,
        watchers: item.watchers_count ?? 0,
        forks: item.forks_count ?? 0,
        issues: item.open_issues_count ?? 0,
        created_at: item.created_at,
        updated_at: item.updated_at,
        size: item.size ?? 0,
      };
    })
  );

  return {
    total_count: result.total_count,
    items: itemsWithLanguages,
  };
});
