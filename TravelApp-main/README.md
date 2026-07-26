# Travel Guide App

**Student ID:** 220408051
**Name:** Ahmet Ata Özdemir

## Project Overview

This is a React Native Travel Guide App built with Expo and React Navigation. The app demonstrates multi-screen navigation using Stack Navigators and Bottom Tab Navigators, with data passing between screens.

## Project Structure

```
TravelApp/
├── App.js                 # Main app component with navigation setup
├── screens/
│   ├── HomeScreen.js      # Home screen with location buttons
│   ├── DetailsScreen.js   # Details screen showing place information
│   └── SettingsScreen.js  # Settings screen with app version
├── package.json           # Project dependencies
└── README.md             # This file
```

## Features

- **Stack Navigation**: Navigate between Home and Details screens
- **Bottom Tab Navigation**: Switch between Explore and Settings tabs
- **Route Parameters**: Pass data (place name and rating) between screens
- **Custom Styling**: Styled headers and tab bar with icons
- **Icons**: Ionicons integration for tab navigation

## Prerequisites

- Node.js and npm installed on your system
- Expo Go app installed on your physical device (for testing)
- Git installed for version control

## Installation

1. Clone the repository:
```bash
https://github.com/izamaeta/TravelApp.git
cd TravelApp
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

- `@react-navigation/native`: Core navigation library
- `@react-navigation/native-stack`: Stack navigator
- `@react-navigation/bottom-tabs`: Bottom tab navigator
- `react-native-screens`: Native screen components
- `react-native-safe-area-context`: Safe area handling
- `@expo/vector-icons`: Icon library (Ionicons)


## Notes

- The app uses React Navigation v7
- Built with Expo SDK 54
- Tested on both iOS and Android platforms
