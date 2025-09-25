import axios from "axios";

const github = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github+json",
  },
});

export const searchRepositories = async (params: Record<string, string | number>) => {
  const response = await github.get("/search/repositories", { params });
  return response.data;
};

export const fetchRepositoryLanguages = async (owner: string, repo: string): Promise<string[]> => {
  const response = await github.get(`/repos/${owner}/${repo}/languages`);
  return Object.keys(response.data);
};
