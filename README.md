# Army Command Center - Frontend Application

A modern, responsive, military-themed Single Page Application (SPA) built with React + Vite.

## Features

- **Army Theme**: Olive green, sand beige, dark mode aesthetics with **Dark Camouflage Background**.
- **3D Elements**: Interactive 3D Tactical Globe on Home page.
- **Frontend Authentication**: Sign Up, Login, Logout (simulated with localStorage).
- **User Profile**: Editable "Command Center" profile with bio, social links, and theme switcher.
- **Responsive Design**: Mobile-first, works on all devices.
- **Modern UI**: Animations, glassmorphism, custom icons.

## Tech Stack

- **React 18**
- **Vite**
- **TailwindCSS** (for styling)
- **Framer Motion** (for animations)
- **React Router DOM** (for navigation)
- **Lucide React** (for icons)

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Navigate to `http://localhost:5173` (or port shown in terminal).

## Usage

- **Sign Up**: Create a new account. Your data is stored locally in your browser.
- **Login**: Use the credentials you just created.
- **Profile**: Click on your avatar or name in the navbar to access the Command Center.
- **Edit Profile**: Update your bio and social links.
- **Switch Theme**: Toggle between "Night Ops" (Dark) and "Desert Storm" (Light/Sand) modes in the Profile page.

## Note

This application is frontend-only. All data persistence is simulated using `localStorage`. Clearing your browser data will reset the application state.
