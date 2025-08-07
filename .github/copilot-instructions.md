<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# GitHub Profile Analyzer - Copilot Instructions

## Project Overview
This is a GitHub Profile Analyzer built with Next.js, TypeScript, and Tailwind CSS. The application fetches data from the GitHub API to display user profiles, programming language statistics, repository information, and commit activity.

## Key Features to Implement
- GitHub username search functionality
- User profile display with avatar, bio, and stats
- Programming language usage charts (using Chart.js or Recharts)
- Top repositories list with stars/forks count
- Weekly commit activity visualization
- Responsive design with Tailwind CSS

## Technical Guidelines
- Use TypeScript for all components and utilities
- Implement proper error handling for API calls
- Use Next.js App Router (already configured)
- Follow React best practices with hooks
- Implement loading states and error boundaries
- Use Tailwind CSS for styling with responsive design

## GitHub API Integration
- Use the GitHub REST API v4
- Implement rate limiting awareness
- Handle authentication if needed for higher rate limits
- Cache data appropriately to reduce API calls

## Code Style
- Use functional components with hooks
- Implement proper TypeScript interfaces for API responses
- Follow Next.js naming conventions
- Use descriptive component and variable names
- Implement proper error handling and loading states
