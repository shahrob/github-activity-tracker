import React from "react";
import Image from "next/image";
import type { GitHubUser } from "../types/github";

const Profile: React.FC<{ user: GitHubUser }> = ({ user }) => (
  <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg mx-auto relative overflow-hidden hover-lift animate-slide-in-up">
    {/* Background Pattern */}
    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-50 -translate-y-16 translate-x-16 animate-pulse-custom"></div>
    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-100 to-pink-100 rounded-full opacity-50 translate-y-12 -translate-x-12 animate-bounce-custom"></div>

    <div className="relative z-10">
      {/* Avatar Section */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative animate-fade-in">
          <Image
            src={user.avatar_url}
            alt="avatar"
            width={128}
            height={128}
            className="w-32 h-32 rounded-full shadow-lg border-4 border-white ring-4 ring-blue-100 hover-scale transition-all duration-300"
          />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center animate-pulse-custom">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mt-4 text-center animate-fade-in animate-stagger-1">
          {user.name || user.login}
        </h2>
        <p className="text-blue-600 font-medium animate-fade-in animate-stagger-2">
          @{user.login}
        </p>
      </div>

      {/* Bio Section */}
      {user.bio && (
        <div className="mb-6 text-center">
          <p className="text-gray-600 leading-relaxed italic">&ldquo;{user.bio}&rdquo;</p>
        </div>
      )}

      {/* Info Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {user.location && (
          <div className="flex items-center gap-2 text-gray-600">
            <svg
              className="w-5 h-5 text-blue-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm">{user.location}</span>
          </div>
        )}

        {user.company && (
          <div className="flex items-center gap-2 text-gray-600">
            <svg
              className="w-5 h-5 text-purple-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm3 1h6v4H7V5zm8 8v2a1 1 0 01-1 1H6a1 1 0 01-1-1v-2h8z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-sm">{user.company}</span>
          </div>
        )}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
          <div className="text-2xl font-bold text-blue-600">
            {user.public_repos}
          </div>
          <div className="text-xs text-blue-500 font-medium">Repositories</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
          <div className="text-2xl font-bold text-green-600">
            {user.followers}
          </div>
          <div className="text-xs text-green-500 font-medium">Followers</div>
        </div>
        <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
          <div className="text-2xl font-bold text-purple-600">
            {user.following}
          </div>
          <div className="text-xs text-purple-500 font-medium">Following</div>
        </div>
      </div>

      {/* Action Button */}
      <div className="text-center">
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-xl hover:from-gray-700 hover:to-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          View on GitHub
        </a>
      </div>
    </div>
  </div>
);

export default Profile;
