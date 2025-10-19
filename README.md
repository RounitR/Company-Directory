# Company Directory

A modern, responsive web application for discovering and exploring Indian companies across various industries, locations, and sizes. Built with React, TypeScript, and modern web technologies for optimal performance and user experience.

## Screenshot

![Company Directory Homepage](./screenshot.png)

*Homepage showing the company directory with search, filtering, and company listings*

## Features

- **Smart Search**: Real-time search with debounced input for smooth performance
- **Advanced Filtering**: Multi-criteria filtering by industry, location, company size, and founding year
- **Intelligent Sorting**: Sort companies by name (alphabetical) or founding year
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **High Performance**: Efficient data fetching with caching and server-side pagination
- **Modern UI**: Clean, accessible interface with smooth animations and loading states
- **Accessibility**: Full keyboard navigation and screen reader support

## Dataset

This application features a comprehensive dataset of **60 prominent Indian companies** representing the diverse business landscape of India:

- **Industries**: Technology, Banking, Telecommunications, Energy, Automotive, Pharmaceuticals, Steel, Retail, and more
- **Locations**: Major Indian business hubs including Mumbai, Bangalore, Delhi, Chennai, Hyderabad, Pune, and others
- **Company Sizes**: Ranging from Large enterprises (10,000+ employees) to Medium-sized companies (1,000-9,999 employees)
- **Historical Range**: Companies founded from 1868 to 2007, showcasing India's industrial evolution

The dataset includes industry leaders like Tata Consultancy Services, Reliance Industries, HDFC Bank, Infosys, Wipro, and many other major corporations.

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with shadcn/ui components
- **Data Fetching**: TanStack Query for efficient caching and state management
- **Icons**: Lucide React for consistent iconography
- **Development API**: JSON Server for mock REST API during development

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd company-directory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Start JSON Server (for development)**
   ```bash
   npm run api
   ```

The application will be available at `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run api` - Start JSON Server for development API
- `npm run lint` - Run ESLint for code quality

## Deployment

### Production Build

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Netlify Deployment

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. The `_redirects` file is already configured for SPA routing

For automatic deployments, connect your GitHub repository to Netlify and set the build command to `npm run build` with publish directory as `dist`.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CompanyCard.tsx     # Individual company display
│   ├── FilterPanel.tsx     # Search and filter controls
│   ├── LoadingSkeleton.tsx # Loading state components
│   └── ui/                 # shadcn/ui components
├── hooks/              # Custom React hooks
│   ├── use-debounce.ts    # Search debouncing
│   └── use-mobile.tsx     # Responsive utilities
├── lib/                # Utility functions and API
│   ├── api.ts             # Data fetching logic
│   └── utils.ts           # Helper functions
├── pages/              # Application pages
│   └── Index.tsx          # Main company directory page
└── data/               # Static data and types
```

## Key Features Implementation

### Search & Filtering
- **Debounced Search**: 300ms delay for optimal performance
- **Multi-criteria Filtering**: Industry, location, size, and founding year
- **Real-time Results**: Instant feedback with loading states

### Performance Optimizations
- **Data Caching**: TanStack Query for efficient data management
- **Pagination**: Server-side pagination with proper total count handling
- **Lazy Loading**: Optimized component rendering
- **Responsive Images**: Efficient asset loading

### User Experience
- **Loading States**: Skeleton screens during data fetching
- **Error Handling**: Graceful error recovery with retry options
- **Empty States**: Helpful messages when no results found
- **Keyboard Navigation**: Full accessibility support

## Configuration

### Environment Setup
The application automatically detects the environment and uses appropriate data sources:
- **Development**: JSON Server API (`http://localhost:3001`)
- **Production**: Static JSON file for optimal performance

### API Endpoints
- `GET /companies` - Fetch companies with query parameters
- Supports: `search`, `industry`, `location`, `size`, `founded`, `sortBy`, `sortOrder`, `page`, `limit`

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Data sourced from publicly available information about Indian companies
- UI components built with shadcn/ui design system
- Icons provided by Lucide React

---

**Built for exploring India's corporate landscape**
