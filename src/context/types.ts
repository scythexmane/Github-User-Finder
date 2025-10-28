// src/context/types.ts
export type User = {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name?: string;
  bio?: string;
  followers: number;
  following: number;
  location?: string;
  blog?: string;
};

export type Repo = {
  id: number;
  name: string;
  html_url: string;
  description?: string;
  stargazers_count: number;
  language?: string;
  updated_at: string;
};
