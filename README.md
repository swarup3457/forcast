# Forecast Parameters App

A starter React + Vite app with MUI and Storybook included. Each dropdown/select is implemented as a separate component and has a Storybook story.

## Features
- Vite + React 18
- Material UI 5
- Storybook (basic configuration)
- Each dropdown is its own component wrapping a shared `BaseSelect` (implements the InputLabel + MuiSelect snippet you provided)

## Setup (locally)
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run dev server:
   ```bash
   npm run dev
   ```
3. Run Storybook:
   ```bash
   npm run storybook
   ```

Notes:
- This repository is a starting point. On the first `npm install`, your machine will download dependencies. Storybook + Vite configs are basic and may need tweaks depending on your environment.
- I intentionally kept components small and focused. You can extend them (async loading, prop-types/TypeScript, form validation, accessibility labels) as needed.

