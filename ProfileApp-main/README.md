# Profile Card App

**Student ID:** 220408051  
**Name:** Ahmet Ata Özdemir

## Project Overview

This is a React Native Profile Card application built with Expo. The app demonstrates fundamental React Native concepts including creating reusable components, styling with StyleSheet, and laying out elements using Flexbox.

## Features

- **Reusable Components**: ProfileCard component that can be used multiple times
- **Styling with StyleSheet**: Professional styling using React Native's StyleSheet API
- **Flexbox Layout**: Centered content and proper spacing
- **Platform-specific Shadows**: iOS and Android shadow support
- **Scrollable List**: ScrollView for displaying multiple profile cards
- **Interactive Cards**: TouchableOpacity with Alert feedback

## Project Structure

```
ProfileApp/
├── App.js                          # Main app component
├── components/
│   └── ProfileCard.js             # Reusable profile card component
├── assets/                         # Profile images folder
│   ├── ada.png                    # Ada Lovelace image
│   ├── grace.png                  # Grace Hopper image
│   └── hedy.png                   # Hedy Lamarr image
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## Prerequisites

- Node.js and npm installed on your system
- The Expo Go app installed on your physical device (iOS or Android)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/ProfileApp.git
cd ProfileApp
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
- Scan the QR code with Expo Go app on your physical device
- Press `a` to open on Android emulator
- Press `i` to open on iOS simulator

**Note for iOS users**: If you face issues running with `npx expo start --tunnel`, install ngrok locally:
```bash
npm install @expo/ngrok
npx expo start --tunnel
```

## Adding Profile Images

Before running the app, make sure to add profile images to the `assets` folder:
- `ada.png` - Square profile image for Ada Lovelace
- `grace.png` - Square profile image for Grace Hopper
- `hedy.png` - Square profile image for Hedy Lamarr

The images should be square (e.g., 200x200 or 300x300 pixels) for best results.

## Dependencies

- `expo`: Expo SDK 54
- `react-native-safe-area-context`: Safe area handling for different devices
- `react-native`: React Native framework

## Lab Parts Completed

- ✅ Part 1: Project Setup & First Component
- ✅ Part 2: Creating a Reusable ProfileCard Component
- ✅ Part 3: Displaying a List of Profiles
- ✅ Part 4: Adding Interactivity

## Component Details

### ProfileCard Component

The `ProfileCard` component accepts three props:
- `name`: The person's name (string)
- `role`: The person's role/profession (string)
- `imageSource`: The image source using `require()` (object)

**Features:**
- Circular avatar image
- Styled name and role text
- Platform-specific shadows (iOS and Android)
- Touchable with Alert feedback

### Styling

The app uses StyleSheet API for styling:
- **Container**: Light gray background (#f0f2f5)
- **Card**: White background with rounded corners and shadow
- **Avatar**: Circular image (100x100 pixels)
- **Typography**: Bold name, gray role text

## Git Commits

All major parts have been committed with clear commit messages:
- `init` - Initial project setup
- `feat: add ProfileCard component with styling` - ProfileCard component creation
- `feat: display list of profiles with ScrollView` - List implementation
- `feat: add interactivity with TouchableOpacity and Alert` - Interactive features

## Notes

- The app uses Expo SDK 54
- Built with React Native 0.81.5
- SafeAreaView is used for proper display on devices with notches
- All styling uses StyleSheet for performance
- Platform-specific shadow implementation for iOS and Android
