# Day 2 - Application Architecture & Routing

## Goal

Build the application architecture that will support the entire MoneyMind AI platform.

Instead of jumping directly into authentication or dashboards, the focus was on creating a scalable frontend foundation using a feature-first architecture.

---

# Completed

## React Router Setup

Configured React Router using the Data Router API.

Implemented routes for:

- Landing Page (`/`)
- Login (`/login`)
- Register (`/register`)
- Dashboard (`/dashboard`)
- 404 Page (`*`)

---

## Feature-Based Architecture

Reorganized the project into a feature-first architecture.

```text
src/
├── features/
│   ├── landing/
│   ├── auth/
│   ├── dashboard/
│   └── shared/
```

Each feature now owns its pages and will eventually own its components, services, hooks, and types.

---

## Nested Layout Architecture

Implemented reusable layouts using React Router's nested routing.

Created:

```text
layouts/
├── MainLayout.tsx
├── AuthLayout.tsx
└── DashboardLayout.tsx
```

The application flow is now:

```text
Browser
    │
    ▼
main.tsx
    │
    ▼
App.tsx
    │
    ▼
RouterProvider
    │
    ▼
Layouts
    │
    ▼
Pages
```

This architecture allows different sections of the application to share layouts without duplicating UI.

---

## Application Providers

Created the application provider structure.

```text
app/
└── providers/
```

Configured:

- Theme Provider
- React Query Provider

Updated `main.tsx` to wrap the application with the required providers.

---

## Theme Support

Integrated `next-themes`.

Implemented:

- Light Mode
- Dark Mode
- System Theme Support

Verified that theme switching works correctly.

---

## React Query

Configured TanStack Query for server state management.

Created a reusable `QueryProvider` for future API integration.

---

## Axios Infrastructure

Created a centralized Axios instance.

Future enhancements will include:

- JWT Authentication
- Refresh Token Handling
- Global Error Handling
- Request/Response Interceptors

---

## Common Component Architecture

Created a reusable component structure.

```text
components/
└── common/
    ├── Logo/
    ├── Navbar/
    ├── Footer/
    ├── ThemeToggle/
    └── LoadingSpinner/
```

Each component follows its own folder structure with barrel exports.

---

## Logo Component

Built the first reusable component.

Features:

- Reusable across the application
- Supports navigation back to the home page
- Configurable for future sidebar and branding requirements

---

## Theme Toggle

Implemented and tested the Theme Toggle component.

Verified:

- Light Theme
- Dark Theme
- Theme persistence

---

## Development Improvements

Resolved an issue where `shadcn/ui` generated components inside a literal `@` directory.

Root cause:

- The latest Vite TypeScript configuration did not expose path aliases to the shadcn CLI.

Solution:

Added the alias configuration to the root `tsconfig.json`, allowing future shadcn components to be generated correctly under `src/`.

---

# Current Project Structure

```text
src/
├── app/
│   ├── providers/
│   ├── App.tsx
│   └── router.tsx
│
├── components/
│   ├── common/
│   └── ui/
│
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── landing/
│   └── shared/
│
├── layouts/
├── lib/
├── routes/
├── services/
├── store/
├── types/
└── utils/
```

---

# Progress

- ✅ React Router
- ✅ Feature-Based Architecture
- ✅ Nested Layouts
- ✅ Theme Provider
- ✅ React Query
- ✅ Axios Setup
- ✅ Logo Component
- ✅ Theme Toggle
- ✅ Common Component Structure

---

# Next Steps (Day 3)

- Build Navbar
- Build Footer
- Build Loading Spinner
- Build Landing Page
- Add Toast Notifications
- Configure Authentication UI
- Prepare Backend Authentication APIs