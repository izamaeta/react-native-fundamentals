# Profile Card App

**Student ID:** 220408051  
**Name:** Ahmet Ata Özdemir

## Project Overview

This is a React Native Profile Card App built with Expo that demonstrates advanced styling techniques including custom fonts, theme support, responsive layouts, cross-platform shadows, and interactive components.

## Project Structure

```
ProfileCardApp/
├── App.js                    # Main app component with font loading
├── theme.js                  # Design tokens (colors, spacing, fonts, radii)
├── screens/
│   └── ProfileScreen.js      # Main profile screen with card component
├── assets/
│   └── fonts/
│       ├── Montserrat-Regular.ttf
│       └── Montserrat-Bold.ttf
├── package.json              # Project dependencies
└── README.md                 # This file
```

## Features

- **Custom Fonts**: Montserrat font family loaded via expo-font
- **Theme System**: Light and dark theme support with design tokens
- **Profile Card**: Polished card component with cross-platform shadows
- **Interactive Elements**: Theme toggle button and Like button with press feedback
- **Responsive Layout**: Adapts to different screen sizes using useWindowDimensions
- **Design Tokens**: Reusable color palettes, spacing, border radius, and font constants

## Prerequisites

- Node.js and npm installed on your system
- Expo Go app installed on your physical device (for testing)
- Git installed for version control

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/ProfileCardApp.git
cd ProfileCardApp
```

2. Install dependencies:
```bash
npm install
```

## Running the App

To start the development server:

```bash
npx expo start
```

Then:
- Press `a` to open on Android emulator
- Press `i` to open on iOS simulator
- Scan the QR code with Expo Go app on your physical device

## Dependencies

- `expo`: Expo SDK 54
- `expo-font`: Custom font loading
- `@expo/vector-icons`: Icon library (Ionicons)
- `react-native`: React Native framework

## Lab Parts Completed

- ✅ Part 1: Project Setup & Installing Custom Fonts
- ✅ Part 2: Creating Design Tokens & Theme System
- ✅ Part 3: Building the Profile Card with Shadows
- ✅ Part 4: Adding Interactive Elements & Theme Toggle
- ✅ Part 5: Making the Layout Responsive

## Design System

### Colors
- **Light Theme**: White background (#FFFFFF), dark text (#1B1B1B)
- **Dark Theme**: Dark background (#1F1F1F), white text (#FFFFFF)

### Spacing
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px

### Border Radius
- `sm`: 8px
- `md`: 12px
- `lg`: 20px

### Fonts
- Regular: Montserrat
- Bold: MontserratBold

## Git Commits

All major parts have been committed with clear commit messages:
- `chore: initial project setup with custom fonts`
- `feat: setup project and load custom fonts (Part 1)`
- `feat: create theme system with design tokens (Part 2)`
- `feat: add profile card with cross-platform shadows (Part 3)`
- `feat: add theme toggle and interactive like button (Part 4)`
- `feat: implement responsive layout with useWindowDimensions (Part 5)`
- `docs: add README with project structure and instructions`

## Notes

- The app uses Expo SDK 54
- Built with React Native 0.81.5
- Custom fonts are loaded from local assets
- Shadows work on both iOS and Android platforms
- Responsive design adapts to screens wider than 500px
