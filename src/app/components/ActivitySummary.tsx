"use client";

import React from "react";
import type { CommitData } from "../types/github";

interface ActivitySummaryProps {
  activity: CommitData[];
}

const ActivitySummary: React.FC<ActivitySummaryProps> = ({ activity }) => {
  const totalCommits = activity.reduce((sum, week) => sum + week.total, 0);
  const recentWeeks = activity.slice(-4); // Last 4 weeks
  const recentCommits = recentWeeks.reduce((sum, week) => sum + week.total, 0);
  const avgWeekly = totalCommits / 52;

  // Find most active week
  const maxWeek = activity.reduce(
    (max, week) => (week.total > max.total ? week : max),
    activity[0]
  );

  const weeksAgo = activity.length - 1 - activity.indexOf(maxWeek);

  // Calculate streak
  const currentStreak = (() => {
    let streak = 0;
    for (let i = activity.length - 1; i >= 0; i--) {
      if (activity[i].total > 0) streak++;
      else break;
    }
    return streak;
  })();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 w-full h-fit">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg">
          <svg
            className="w-6 h-6 text-green-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-800">Activity Overview</h3>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl text-center">
          <div className="flex items-center justify-center mb-2">
            <svg
              className="w-6 h-6 text-blue-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zm6 7a1 1 0 011 1v3a1 1 0 11-2 0v-3a1 1 0 011-1zm-3 3a1 1 0 01-1 1H8a1 1 0 110-2h2a1 1 0 011 1zm-1-1a1 1 0 100-2 1 1 0 000 2z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="text-2xl font-bold text-blue-600">{totalCommits}</div>
          <div className="text-xs text-blue-500 font-medium">Total Commits</div>
          <div className="text-xs text-gray-500 mt-1">Past 52 weeks</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl text-center">
          <div className="flex items-center justify-center mb-2">
            <svg
              className="w-6 h-6 text-green-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="text-2xl font-bold text-green-600">
            {recentCommits}
          </div>
          <div className="text-xs text-green-500 font-medium">
            Recent Activity
          </div>
          <div className="text-xs text-gray-500 mt-1">Last 4 weeks</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl text-center">
          <div className="flex items-center justify-center mb-2">
            <svg
              className="w-6 h-6 text-purple-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="text-2xl font-bold text-purple-600">
            {avgWeekly.toFixed(1)}
          </div>
          <div className="text-xs text-purple-500 font-medium">
            Weekly Average
          </div>
          <div className="text-xs text-gray-500 mt-1">Commits per week</div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl text-center">
          <div className="flex items-center justify-center mb-2">
            <svg
              className="w-6 h-6 text-orange-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <div className="text-2xl font-bold text-orange-600">
            {maxWeek.total}
          </div>
          <div className="text-xs text-orange-500 font-medium">Peak Week</div>
          <div className="text-xs text-gray-500 mt-1">
            {weeksAgo === 0 ? "This week" : `${weeksAgo} weeks ago`}
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            <span className="text-gray-600">Current Streak:</span>
            <span className="font-semibold text-gray-800">
              {currentStreak} weeks
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
            <span className="text-gray-600">Active Weeks:</span>
            <span className="font-semibold text-gray-800">
              {activity.filter((w) => w.total > 0).length} / 52
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivitySummary;
