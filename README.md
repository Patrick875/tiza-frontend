# Tiza Client

A modern frontend client for the Tiza platform built with Vue 3 and Vite.

## Description

This repository contains the frontend application responsible for rendering the Tiza user interface, managing client-side state, handling API requests, and providing a responsive shopping experience.

## Stack

- Vue 3
- TypeScript
- Vite
- Tailwind CSS
- PrimeVue
- Pinia
- Vue Router
- @tanstack/vue-query
- Axios
- Vitest for unit testing

## Key project structure

```
├── public/
│   ├── index.html
│   └── mockServiceWorker.js
├── src/
│   ├── assets/           # Static assets like images
│   ├── components/       # Reusable Vue components
│   ├── composables/      # Vue composition helpers and auth hooks
│   ├── lib/              # Shared libraries (axios, queryClient)
│   ├── mocks/            # Mock service worker and test/mock data
│   ├── router/           # Vue Router setup
│   ├── services/         # API integration and business logic
│   ├── store/            # Pinia stores for app state
│   ├── tests/            # Unit tests
│   ├── types/            # Shared TypeScript types
│   ├── utils/            # Utility helpers and constants
│   ├── App.vue
│   ├── main.ts
│   └── style.css
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Run tests:
   ```bash
   npm run test
   ```

## Notes

- This project uses Vue 3 single-file components and TypeScript.
- Tailwind CSS is enabled through `@tailwindcss/vite`.
- The app uses `pinia` for state management and `vue-router` for routing.
- Mock API responses are managed with `msw` in `public/mockServiceWorker.js`.
