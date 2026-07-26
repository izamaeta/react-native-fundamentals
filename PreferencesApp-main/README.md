# Preferences & Auth App

**Student ID:** 220408051  
**Name:** Ahmet Ata Özdemir

## Project Overview

This is a React Native application that demonstrates real-world state management patterns. The app implements local UI state using `useState`, side effects using `useEffect`, global state using Context API, persistent storage using AsyncStorage, and logic reuse with custom hooks.

## Features

- **Login/Logout Flow**: Mock authentication with username
- **Persisted Login Session**: Login state persists across app restarts using AsyncStorage
- **Global User State**: Context API for managing user state across screens
- **Persisted Theme Preference**: Light/dark theme preference saved to AsyncStorage
- **Settings Screen**: User can toggle theme and logout
- **Custom Hooks**: Reusable logic with `useTheme` hook

## Project Structure

```
PreferencesApp/
├── App.js                          # Main app component with navigation
├── context/
│   └── AuthContext.js             # Global authentication state
├── hooks/
│   └── useTheme.js                 # Custom hook for theme management
├── screens/
│   ├── LoginScreen.js              # Login screen with form
│   ├── HomeScreen.js                # Home screen with welcome message
│   └── SettingsScreen.js           # Settings with theme toggle and logout
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## Prerequisites

- Node.js and npm installed
- Expo Go installed on your device
- Completion of React Navigation and State Management lectures

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/PreferencesApp.git
cd PreferencesApp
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
- `@react-navigation/native`: Navigation library
- `@react-navigation/native-stack`: Stack navigator
- `react-native-screens`: Native screen components
- `react-native-safe-area-context`: Safe area handling
- `@react-native-async-storage/async-storage`: Local persistent storage

## State Management Patterns

### 1. Local State (useState)
- Login form state in `LoginScreen`
- Username input handling

### 2. Global State (Context API)
- User authentication state in `AuthContext`
- Accessible across all screens without prop drilling

### 3. Persistent Storage (AsyncStorage)
- User login session persists across app restarts
- Theme preference saved and restored

### 4. Custom Hooks
- `useTheme` hook encapsulates theme logic
- Reusable across components

## Lab Parts Completed

- ✅ Part 1: Project Setup
- ✅ Part 2: Navigation Setup
- ✅ Part 3: Authentication State (useState)
- ✅ Part 4: Global State with Context API
- ✅ Part 5: Persist Auth with AsyncStorage
- ✅ Part 6: Theme Preference (Custom Hook)

## Git Commits

All major parts have been committed with clear commit messages:
- `feat: initialize project and install dependencies`
- `feat: setup stack navigation`
- `feat: basic login using local state`
- `feat: global auth state using context api`
- `feat: persist authentication with asyncstorage`
- `feat: theme preference with custom hook and persistence`

## How It Works

### Authentication Flow
1. User enters username on Login screen
2. Login action updates global state via Context API
3. User state is saved to AsyncStorage
4. App navigates to Home screen
5. On app restart, user state is loaded from AsyncStorage
6. If user exists, app navigates directly to Home screen

### Theme Management
1. User toggles theme in Settings screen
2. `useTheme` hook updates theme state
3. Theme preference is saved to AsyncStorage
4. Theme persists across app restarts
5. UI updates dynamically based on theme

## Testing Checklist

- ✅ Login persists after app restart
- ✅ Logout clears storage
- ✅ Theme preference persists
- ✅ No prop drilling (using Context API)
- ✅ No console warnings
- ✅ Clean commits per part

## Notes

- The app uses Expo SDK 54
- Built with React Native 0.81.5
- AsyncStorage is used for all persistent data
- Context API eliminates prop drilling
- Custom hooks promote code reuse
