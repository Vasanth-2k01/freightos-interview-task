# Rick and Morty Character Explorer

A React application built for the Freightos R&D technical test. It allows users to browse characters from the Rick and Morty universe with filtering and pagination.

## Features

- **Character List**: Displays character name, image, and status.
- **Search & Filter**: Search by name (debounced) and filter by status (Alive/Dead).
- **Smooth Navigation**: Pagination with smooth scroll to top and manual scroll restoration on refresh.
- **Skeleton Loading**: Used `react-loading-skeleton` for better user experience during data fetching.
- **Responsive Design**: Modern UI that works across mobile and desktop.

## Setup & Running

To run this project locally:

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

## Technical Choices

- **TypeScript**: Used for better type safety and developer experience.
- **Axios**: Handled API requests and 404/Empty result edge cases.
- **Debounce**: Implemented 500ms delay on search to avoid unnecessary API calls.
- **Manual Scroll Restoration**: Ensured the page always starts at the top on reload to avoid browser scroll persistence issues.
- **CSS Variables**: Used for consistent theme management (dark mode aesthetic).
