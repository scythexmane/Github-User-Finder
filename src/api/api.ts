import axios from "axios";

const api = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github.v3+json",
    Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
  },
  timeout: 10000,
});

export const fetchUser = (username: string) => api.get(`/users/${username}`);
export const fetchRepos = (username: string, page = 1, per_page = 30) =>
  api.get(`/users/${username}/repos`, {
    params: { page, per_page, sort: "updated" },
  });
