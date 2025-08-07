import React from "react";
import type { Repository } from "../types/github";

const RepoList: React.FC<{ repos: Repository[] }> = ({ repos }) => (
  <div className="bg-white rounded-2xl shadow-xl p-6 w-full h-fit hover-lift animate-slide-in-up">
    <div className="flex items-center gap-3 mb-6 animate-fade-in">
      <div className="p-2 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg hover-scale">
        <svg
          className="w-6 h-6 text-yellow-600"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-gray-800">Top Repositories</h3>
    </div>

    <div className="space-y-4">
      {repos.slice(0, 5).map((repo, index) => (
        <div
          key={repo.id}
          className={`group relative hover-lift animate-fade-in animate-stagger-${Math.min(
            index + 1,
            4
          )}`}
        >
          <div className="border-l-4 border-gradient-to-b from-blue-400 to-purple-500 pl-4 pb-4 transition-all duration-300 hover:border-l-6 hover:pl-6">
            {/* Repository Header */}
            <div className="flex items-start justify-between mb-2">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-lg text-blue-600 hover:text-blue-800 transition-all duration-200 group-hover:underline hover-scale"
              >
                {repo.name}
              </a>
              <div className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600 hover:bg-gray-200 transition-colors">
                #{index + 1}
              </div>
            </div>

            {/* Description */}
            {repo.description && (
              <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                {repo.description}
              </p>
            )}

            {/* Repository Stats */}
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-yellow-600">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-medium">
                  {repo.stargazers_count.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center gap-1 text-blue-600">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414L2.586 7l3.707-3.707a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">
                  {repo.forks_count.toLocaleString()}
                </span>
              </div>

              {repo.language && (
                <div className="flex items-center gap-1 ml-auto">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"></div>
                  <span className="text-gray-700 font-medium text-xs">
                    {repo.language}
                  </span>
                </div>
              )}
            </div>

            {/* Topics */}
            {repo.topics && repo.topics.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-3">
                {repo.topics.slice(0, 3).map((topic) => (
                  <span
                    key={topic}
                    className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md font-medium"
                  >
                    {topic}
                  </span>
                ))}
                {repo.topics.length > 3 && (
                  <span className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded-md">
                    +{repo.topics.length - 3} more
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>

    {repos.length > 5 && (
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          Showing top 5 of {repos.length} repositories
        </p>
      </div>
    )}
  </div>
);

export default RepoList;
