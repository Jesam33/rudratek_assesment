# AI Usage Disclosure

This project was built with the assistance of **Gemini** (AI Coding Assistant).

## Tools Used
- **Gemini**: For project scaffolding, component architecture, and implementation.

## Parts Built with AI
- **Styling**: Implementation of a dual-mode (Light/Dark) monochrome design system using Tailwind CSS and CSS variables.
- **Mock Data**: Generation of a realistic JSON dataset including edge cases.


## Changes & Rejections
- **Monochrome Refinement**: I explicitly requested a monochrome theme, which the AI then applied consistently across all components.
- **Detail Panel**: I chose a slide-over panel design instead of a separate page to provide a faster, more "app-like" experience, which the AI correctly implemented.
- **Budget Field**: I added the "Budget" field as the extra required field to demonstrate a realistic internal KPI.

## Agreements & Disagreements
- **Agree**: The separation of concerns between types, mock data, and pure UI components (Badges, Tables) is excellent for maintainability.
- **Disagree/Adjustment**: I adjusted the search logic to include both Project Name and Client Name to ensure a better user experience, as a project-only search felt too limited for an internal system.
