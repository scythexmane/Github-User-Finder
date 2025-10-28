import React, { createContext, useContext, useState, useCallback } from "react";
import type { ReactNode } from "react";
import { fetchUser, fetchRepos } from "../api/api";
import type { AxiosError } from 'axios';
import type { User, Repo } from "./types";

type State = {
  user: User | null;
  repos: Repo[];
  loading: boolean;
  error: string | null;
  searchUser: (username: string) => Promise<void>;
  loadMoreRepos: () => Promise<void>;
  hasMore: boolean;
};

const GithubContext = createContext<State | undefined>(undefined);
GithubContext.displayName = 'GithubContext';

const REPOS_PER_PAGE = 30;
const CACHE_TTL = 1000 * 60 * 5;

const cacheGet = (key: string) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.__ts > CACHE_TTL) {
      localStorage.removeItem(key);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
};

const cacheSet = (key: string, data: any) =>
  localStorage.setItem(key, JSON.stringify({ __ts: Date.now(), data }));

interface GithubProviderProps {
  children: ReactNode;
}

export const GithubProvider: React.FC<GithubProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchUser = useCallback(async (username: string) => {
    if (!username) return;
    setLoading(true);
    setError(null);
    setRepos([]);
    setUser(null);
    setPage(1);
    
    try {
      let userData: User;
      const userCacheKey = `gh_user_${username}`;
      const cachedUser = cacheGet(userCacheKey);

      if (cachedUser) {
        userData = cachedUser;
      } else {
        const { data } = await fetchUser(username);
        userData = data;
        cacheSet(userCacheKey, data);
      }
      setUser(userData);

      const reposCacheKey = `gh_repos_${username}_1`;
      const cachedRepos = cacheGet(reposCacheKey);
      let repoData: Repo[];

      if (cachedRepos) {
        repoData = cachedRepos;
      } else {
        const { data } = await fetchRepos(username, 1);
        repoData = data;
        cacheSet(reposCacheKey, data);
      }
      
      setRepos(repoData);
      setHasMore(repoData.length === REPOS_PER_PAGE);
      setPage(1);

    } catch (err) {
      const e = err as AxiosError;
      if (e.response?.status === 404) setError("User not found.");
      else if (e.response?.status === 403) setError("GitHub rate limit exceeded.");
      else setError("An unknown request error occurred.");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMoreRepos = useCallback(async () => {
    if (!user || loading || !hasMore) return;
    
    const next = page + 1;
    setLoading(true);
    
    try {
      const cacheKey = `gh_repos_${user.login}_${next}`;
      const cached = cacheGet(cacheKey);
      let newRepos: Repo[];

      if (cached) {
        newRepos = cached;
      } else {
        const { data } = await fetchRepos(user.login, next);
        newRepos = data;
        cacheSet(cacheKey, data);
      }
      
      setRepos((p) => [...p, ...newRepos]);
      setHasMore(newRepos.length === REPOS_PER_PAGE);
      setPage(next);
      
    } catch {
    } finally {
      setLoading(false);
    }
  }, [user, loading, hasMore, page]);

  return (
    <GithubContext.Provider
      value={{ user, repos, loading, error, searchUser, loadMoreRepos, hasMore }}
    >
      {children}
    </GithubContext.Provider>
  );
};

export function useGithub(): State {
  const ctx = useContext(GithubContext);
  if (!ctx) throw new Error("useGithub must be used within GithubProvider");
  return ctx;
}