# React Chatbot (TypeScript + Tailwind)

A simple chatbot project built with React, TypeScript, Vite, and Tailwind CSS.

This project focuses on beginner-friendly frontend structure while still showing practical features that are useful to discuss with recruiters: reusable components, local state management, React context, persistent data with `localStorage`, light and dark mode, and a responsive chat interface.

## Tech Stack

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Day.js](https://img.shields.io/badge/Day.js-Date_Utility-FF5F5F)
![React Context](https://img.shields.io/badge/React_Context-Theme_State-0F172A)

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Day.js

## Screenshots

### Desktop Preview

Shows the main chatbot conversation in light mode with project-focused sample messages.

![Project Chatbot desktop screenshot](./screenshots/app-home.png)

### Dark Mode Preview

Shows the same chatbot layout in dark mode.

![Project Chatbot dark mode screenshot](./screenshots/app-dark.png)

### Mobile Preview

Shows the responsive mobile layout with sample chat messages.

![Project Chatbot mobile screenshot](./screenshots/app-mobile.png)

## Features

- Rule-based chatbot responses powered by `supersimpledev`
- Chat history saved in `localStorage`
- Light and dark mode using React context
- Responsive chat layout for desktop and mobile
- Custom chatbot branding and cleaner recruiter-friendly UI
- Loading state while chatbot responses are being generated

## Project Structure

```text
screenshots/    Project screenshots for GitHub and documentation
src/
  assets/         Images and icons
  components/     Chat UI components
  context/        Theme context for light/dark mode
  App.tsx         Main chatbot page
  main.tsx        App entry point
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Related Projects

React E-commerce Application  
https://github.com/Srinivas-KR-Dev/react-ecommerce-typescript

## Available Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates a production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint checks

## What This Project Demonstrates

- Building a small React app with TypeScript
- Organizing UI into reusable components
- Managing chat messages with React state
- Persisting UI state in the browser
- Using React context for global theme state
- Styling with Tailwind utility classes

## Status

The project is currently lint-clean and builds successfully for production.

This is an ongoing project, and it may continue to change as new improvements, refinements, and features are added.

## Author

- Srinivas KR
- Full Stack Developer
- GitHub: [Srinivas-KR-Dev](https://github.com/Srinivas-KR-Dev)

## License

This project is licensed under the MIT License. See [LICENSE](./LICENSE) for details.
