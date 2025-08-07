"use client";

import React from "react";
import { Pie } from "react-chartjs-2";
import "../utils/chartSetup";
import type { LanguageStats } from "../types/github";

const LanguageChart: React.FC<{ languages: LanguageStats }> = ({
  languages,
}) => {
  const sortedLanguages = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8); // Show top 8 languages

  const data = {
    labels: sortedLanguages.map(([lang]) => lang),
    datasets: [
      {
        data: sortedLanguages.map(([, count]) => count),
        backgroundColor: [
          "#3b82f6", // Blue
          "#f59e0b", // Amber
          "#10b981", // Emerald
          "#6366f1", // Indigo
          "#ef4444", // Red
          "#f97316", // Orange
          "#8b5cf6", // Violet
          "#06b6d4", // Cyan
        ],
        borderColor: "#ffffff",
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: "circle" as const,
          font: {
            size: 12,
            weight: "normal" as const,
          },
          color: "#374151",
        },
      },
      tooltip: {
        backgroundColor: "#1f2937",
        titleColor: "#f9fafb",
        bodyColor: "#f9fafb",
        borderColor: "#6b7280",
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function (context: { label: string; parsed: number }) {
            const total = sortedLanguages.reduce(
              (sum, [, count]) => sum + count,
              0
            );
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${context.label}: ${context.parsed} repos (${percentage}%)`;
          },
        },
      },
    },
    animation: {
      animateRotate: true,
      duration: 1000,
    },
  };

  const totalRepos = sortedLanguages.reduce((sum, [, count]) => sum + count, 0);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 w-full h-fit">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg">
          <svg
            className="w-6 h-6 text-purple-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">
            Language Distribution
          </h3>
          <p className="text-sm text-gray-500">
            {totalRepos} repositories analyzed
          </p>
        </div>
      </div>

      <div className="h-64 mb-4">
        <Pie data={data} options={options} />
      </div>

      {/* Language List */}
      <div className="space-y-2">
        {sortedLanguages.map(([language, count], index) => {
          const percentage = ((count / totalRepos) * 100).toFixed(1);
          const bgColor = data.datasets[0].backgroundColor[index];

          return (
            <div
              key={language}
              className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: bgColor }}
                ></div>
                <span className="font-medium text-gray-700">{language}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-gray-800">{count}</div>
                <div className="text-xs text-gray-500">{percentage}%</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LanguageChart;
