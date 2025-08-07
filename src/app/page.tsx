"use client";

import React, { useState } from "react";
import Profile from "./components/Profile";
import RepoList from "./components/RepoList";
import LanguageChart from "./components/LanguageChart";
import CommitActivityChart from "./components/CommitActivityChart";
import ActivitySummary from "./components/ActivitySummary";
import GitHubIcon from "./components/GitHubIcon";
import {
  fetchUser,
  fetchUserRepositories,
  fetchCommitActivity,
} from "./utils/githubApi";
import type {
  GitHubUser,
  Repository,
  LanguageStats,
  CommitData,
} from "./types/github";

export default function HomePage() {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [languages, setLanguages] = useState<LanguageStats | null>(null);
  const [commitActivity, setCommitActivity] = useState<CommitData[] | null>(
    null
  );

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const userData = await fetchUser(username);
      const repoData = await fetchUserRepositories(username);
      // Language stats aggregation (from repos)
      const langStats: LanguageStats = {};
      repoData.forEach((repo) => {
        if (repo.language) {
          langStats[repo.language] = (langStats[repo.language] || 0) + 1;
        }
      });
      const commitData = await fetchCommitActivity(username);
      setUser(userData);
      setRepos(repoData);
      setLanguages(langStats);
      setCommitActivity(commitData);
    } catch (err) {
      const errorMsg =
        err instanceof Error ? err.message : "Failed to fetch data";
      setError(errorMsg);
      setUser(null);
      setRepos([]);
      setLanguages(null);
      setCommitActivity(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-4xl mx-auto px-4 py-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-6 animate-fade-in">
            <div className="p-3 bg-white/20 rounded-full backdrop-blur-sm hover-scale">
              <GitHubIcon className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold animated-gradient-text">
              GitHub Profile Analyzer
            </h1>
          </div>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in animate-stagger-1">
            Discover comprehensive insights about any GitHub profile including
            repositories, programming languages, and commit activity patterns
            with beautiful visualizations.
          </p>

          {/* Enhanced Search Form */}
          <div className="max-w-md mx-auto">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <input
                  type="text"
                  className="w-full px-6 py-4 text-lg rounded-2xl border-0 shadow-lg focus:outline-none focus:ring-4 focus:ring-white/50 bg-white/95 backdrop-blur-sm placeholder-gray-500"
                  placeholder="Enter GitHub username..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg font-medium"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Searching...
                    </div>
                  ) : (
                    "Analyze"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 mx-auto max-w-md">
            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg shadow-sm">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-red-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-lg text-gray-600">Analyzing GitHub profile...</p>
          </div>
        )}

        {!loading && user && (
          <div className="animate-fade-in grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mt-8">
            {/* Profile Section */}
            <div className="lg:col-span-2 xl:col-span-3 flex justify-center">
              <Profile user={user} />
            </div>

            {/* Charts and Data Section */}
            {languages && Object.keys(languages).length > 0 && (
              <div className="xl:col-span-1">
                <LanguageChart languages={languages} />
              </div>
            )}

            {repos.length > 0 && (
              <div className="xl:col-span-1">
                <RepoList repos={repos} />
              </div>
            )}

            {commitActivity && commitActivity.length > 0 && (
              <>
                <div className="xl:col-span-1">
                  <ActivitySummary activity={commitActivity as CommitData[]} />
                </div>
                <div className="lg:col-span-2 xl:col-span-3">
                  <CommitActivityChart
                    activity={commitActivity as CommitData[]}
                  />
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <GitHubIcon className="w-6 h-6 text-gray-600" />
              <span className="text-lg font-semibold text-gray-800">
                GitHub Profile Analyzer
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              Built with Next.js, TypeScript, and Chart.js
            </p>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
              <span>© 2025 GitHub Profile Analyzer</span>
              <span>•</span>
              <a
                href="https://github.com"
                className="hover:text-gray-700 transition-colors"
              >
                Powered by GitHub API
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
