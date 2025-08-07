"use client";

import React from "react";
import { Bar } from "react-chartjs-2";
import "../utils/chartSetup";
import type { CommitData } from "../types/github";

const CommitActivityChart: React.FC<{ activity: CommitData[] }> = ({
  activity,
}) => {
  // Create more meaningful labels for the weeks
  const labels = activity.map((_, index) => {
    const weeksAgo = activity.length - 1 - index;
    if (weeksAgo === 0) return "This week";
    if (weeksAgo === 1) return "Last week";
    if (weeksAgo <= 4) return `${weeksAgo} weeks ago`;
    if (weeksAgo <= 12) return `${Math.floor(weeksAgo / 4)} months ago`;
    return `${Math.floor(weeksAgo / 4)} months ago`;
  });

  const data = {
    labels: labels,
    datasets: [
      {
        label: "Commits",
        data: activity.map((w) => w.total),
        backgroundColor: "#3b82f6",
        borderColor: "#1d4ed8",
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const maxCommits = Math.max(...activity.map((w) => w.total));
  const totalCommits = activity.reduce((sum, w) => sum + w.total, 0);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: `Past 52 Weeks (${totalCommits} total commits)`,
        color: "#6b7280",
        font: {
          size: 14,
        },
      },
      tooltip: {
        callbacks: {
          title: function (context: { dataIndex: number }[]) {
            const index = context[0].dataIndex;
            const weeksAgo = activity.length - 1 - index;
            if (weeksAgo === 0) return "This week";
            if (weeksAgo === 1) return "Last week";
            return `${weeksAgo} weeks ago`;
          },
          label: function (context: { parsed: { y: number } }) {
            const commits = context.parsed.y;
            return `${commits} commit${commits !== 1 ? "s" : ""}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: maxCommits > 0 ? Math.ceil(maxCommits * 1.1) : 10,
        grid: {
          color: "#f3f4f6",
        },
        ticks: {
          color: "#6b7280",
          stepSize: 1,
        },
      },
      x: {
        grid: {
          color: "#f3f4f6",
        },
        ticks: {
          color: "#6b7280",
          maxTicksLimit: 8,
          callback: function (value: string | number, index: number) {
            const weeksAgo = activity.length - 1 - index;
            if (weeksAgo === 0) return "Now";
            if (weeksAgo % 4 === 0) return `${weeksAgo}w`;
            return "";
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 w-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-lg">
          <svg
            className="w-6 h-6 text-indigo-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">
            Weekly Commit Activity
          </h3>
          <p className="text-sm text-gray-500">
            Contribution pattern over the past year
          </p>
        </div>
      </div>
      <div className="h-80">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default CommitActivityChart;
