# Project Dashboard - Frontend Assignment

A clean, premium monochrome dashboard for managing fictional internal projects.

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Assumptions Made
1. **Client-side focus**: As per requirements, all data processing (filtering, searching) is handled on the client side using the provided mock JSON.
2. **Device types**: The dashboard is designed to be fully responsive, with specific optimizations for mobile (sliding panel, hidden columns) and desktop.
3. **Status values**: Statuses are limited to 'Active', 'On Hold', and 'Completed' to maintain consistency.

## Trade-offs
1. **State Management**: React's built-in `useState` and `useMemo` hooks were used instead of a global state library (like Redux or Zustand). For a dashboard of this scale, hooks offer better readability and less boilerplate.
2. **Routing**: A single-page dashboard with a side-panel for details was chosen over separate routes to minimize layout shifts and provide a faster user experience.
3. **Styling**: Tailwind CSS was used for rapid prototyping and consistent spacing, but paired with custom CSS variables for the monochrome design system.

## Extra Field
- **Budget**: Added to the project details. This field provides financial visibility, which is a common requirement for internal project tracking systems.

## AI Usage
Refer to [AI_USAGE.md](./AI_USAGE.md) for detailed information on how AI was utilized in this project.
