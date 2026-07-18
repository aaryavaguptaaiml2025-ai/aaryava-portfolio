import { useEffect, useState } from "react";

type GithubUser = {
  public_repos: number;
  followers: number;
  created_at: string;
};

type GithubRepo = {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

type Stats = {
  publicRepos: number;
  followers: number;
  memberSince: string;
  topRepos: GithubRepo[];
  loading: boolean;
  error: boolean;
};

export function useGithubStats(username: string): Stats {
  const [state, setState] = useState<Stats>({
    publicRepos: 0,
    followers: 0,
    memberSince: "",
    topRepos: [],
    loading: true,
    error: false,
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchStats() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
        ]);

        if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API error");

        const user: GithubUser = await userRes.json();
        const repos: GithubRepo[] = await reposRes.json();

        if (cancelled) return;

        setState({
          publicRepos: user.public_repos,
          followers: user.followers,
          memberSince: new Date(user.created_at).getFullYear().toString(),
          topRepos: repos.filter((r) => !r.fork).slice(0, 4),
          loading: false,
          error: false,
        });
      } catch {
        if (!cancelled) setState((s) => ({ ...s, loading: false, error: true }));
      }
    }

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return state;
}
