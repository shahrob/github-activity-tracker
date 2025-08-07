# 🔍 GitHub Profile Analyzer

A modern, responsive web application built with Next.js that provides comprehensive analytics and insights for GitHub user profiles. Discover programming language usage, repository statistics, commit activity patterns, and more with beautiful data visualizations.

## ✨ Features

### 🎯 Core Analytics

- **User Profile Overview** - Complete profile information with avatar, bio, and key statistics
- **Repository Analysis** - Top repositories ranked by stars with detailed metrics
- **Language Statistics** - Programming language usage distribution with interactive charts
- **Commit Activity** - Weekly commit patterns and activity trends over the past year
- **Activity Summary** - Comprehensive statistics including streaks and activity metrics

### 🎨 Modern UI/UX

- **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - Fade-in effects, hover transitions, and loading animations
- **Interactive Charts** - Built with Chart.js for engaging data visualization
- **Modern Styling** - Clean design with Tailwind CSS and gradient backgrounds
- **Loading States** - Elegant loading indicators with progress feedback

### 🚀 Technical Features

- **Real-time Data** - Fetches live data from GitHub REST API
- **Rate Limiting** - Intelligent handling of GitHub API rate limits
- **Error Handling** - Comprehensive error handling with user-friendly messages
- **Fallback Data** - Simulated data when API limits are reached
- **TypeScript** - Full type safety throughout the application

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Chart.js](https://www.chartjs.org/) with [react-chartjs-2](https://react-chartjs-2.js.org/)
- **API Client**: [Axios](https://axios-http.com/)
- **Build Tool**: [Turbopack](https://turbo.build/pack) (Next.js)

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/github-analyzer.git
   cd github-analyzer
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🚀 Usage

1. **Search for a GitHub User**

   - Enter any GitHub username in the search field
   - Click "Analyze Profile" or press Enter

2. **Explore the Analytics**

   - **Profile Card**: View user information, follower count, and join date
   - **Language Chart**: See programming language distribution
   - **Top Repositories**: Browse most starred repositories
   - **Activity Summary**: Check commit streaks and activity metrics
   - **Commit Chart**: Analyze weekly commit patterns

3. **Interactive Features**
   - Hover over chart elements for detailed tooltips
   - Click repository links to visit them on GitHub
   - Responsive design adapts to your screen size

## 📊 Data Sources

The application fetches data from the following GitHub API endpoints:

- `GET /users/{username}` - User profile information
- `GET /users/{username}/repos` - User repositories
- `GET /users/{username}/events/public` - Recent public events for commit activity

## 🔧 Configuration

### Environment Variables (Optional)

Create a `.env.local` file in the root directory:

```env
# Optional: GitHub Personal Access Token for higher rate limits
GITHUB_TOKEN=your_github_token_here
```

### API Rate Limits

- **Without token**: 60 requests per hour
- **With token**: 5,000 requests per hour

The application includes intelligent rate limit handling and fallback data generation.

## 🎨 Customization

### Styling

The application uses Tailwind CSS with custom animations defined in `src/app/globals.css`:

- **Custom Animations**: Fade-in, slide-up, hover effects
- **Color Scheme**: Blue/purple gradient theme
- **Responsive Design**: Mobile-first approach

### Components Structure

```
src/app/components/
├── Profile.tsx           # User profile card
├── RepoList.tsx         # Repository list
├── LanguageChart.tsx    # Programming languages pie chart
├── CommitActivityChart.tsx # Weekly commit activity
├── ActivitySummary.tsx  # Activity statistics
└── GitHubIcon.tsx       # GitHub icon component
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [GitHub API](https://docs.github.com/en/rest) for providing comprehensive user data
- [Chart.js](https://www.chartjs.org/) for beautiful chart visualizations
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Next.js](https://nextjs.org/) for the amazing React framework

## 📸 Screenshots

### Desktop View

Beautiful gradient hero section with search functionality and comprehensive analytics dashboard.

### Mobile View

Fully responsive design that adapts perfectly to mobile devices with touch-friendly interactions.

### Chart Analytics

Interactive charts showing programming language distribution and weekly commit activity patterns.

---

**Built with ❤️ using Next.js and TypeScript**

For questions or support, please open an issue on GitHub.

## 🚀 Live Demo

Try the live application: [GitHub Profile Analyzer](https://your-deployment-url.vercel.app)

## 🔮 Future Enhancements

- [ ] GitHub OAuth integration for private repositories
- [ ] Real-time contribution graph visualization
- [ ] Repository language statistics by lines of code
- [ ] User comparison functionality
- [ ] Export analytics to PDF/JSON
- [ ] Dark mode theme support
- [ ] Advanced filtering and sorting options
- [ ] Repository health metrics
- [ ] Team/Organization analytics
