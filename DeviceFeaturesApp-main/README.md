# Device Features App

**Student ID:** 220408051  
**Name:** Ahmet Ata Özdemir

## Project Overview

This is a React Native application that demonstrates access to native device features through Expo APIs. The app implements camera and gallery access, GPS location services, local notifications, and haptic feedback with proper permission handling.

## Features

- **Camera Access**: Take photos using the device camera
- **Gallery Access**: Pick images from the device gallery
- **Image Display**: Display selected images in the app
- **GPS Location**: Get current GPS coordinates
- **Local Notifications**: Trigger notifications when location is retrieved
- **Haptic Feedback**: Provide tactile feedback on user actions
- **Permission Handling**: Properly request and handle device permissions

## Project Structure

```
DeviceFeaturesApp/
├── App.js                          # Main app component with navigation
├── screens/
│   ├── HomeScreen.js               # Home screen with navigation buttons
│   ├── CameraScreen.js             # Camera and gallery functionality
│   └── LocationScreen.js           # GPS location and notifications
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## Prerequisites

- Node.js and npm installed
- Expo Go installed on your physical device
- Completion of State & Effects, AsyncStorage, and Context lectures

## Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/DeviceFeaturesApp.git
cd DeviceFeaturesApp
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
- **Scan the QR code with Expo Go app on your physical device** (recommended for testing native features)

**Important**: Some features like camera and location work best on a physical device. The Expo Go app is required for testing native features.

## Dependencies

- `expo`: Expo SDK 54
- `expo-image-picker`: Camera and gallery access
- `expo-camera`: Camera functionality
- `expo-location`: GPS location services
- `expo-notifications`: Local notifications
- `expo-haptics`: Haptic feedback
- `@react-navigation/native`: Navigation library
- `@react-navigation/native-stack`: Stack navigator
- `react-native-screens`: Native screen components
- `react-native-safe-area-context`: Safe area handling

## Native Features Implemented

### 1. Camera & Gallery
- Request camera permissions
- Request media library permissions
- Take photos using camera
- Pick images from gallery
- Display selected images
- Haptic feedback on successful actions

### 2. Location Services
- Request location permissions
- Get current GPS coordinates
- Display latitude and longitude
- Trigger notification on location retrieval

### 3. Notifications
- Request notification permissions
- Schedule local notifications
- Display notification when location is fetched

### 4. Haptics
- Impact feedback (medium) when picking from gallery
- Success notification feedback when taking photo

## Lab Parts Completed

- ✅ Part 1: Project Setup
- ✅ Part 2: Navigation Setup
- ✅ Part 3: Home Screen
- ✅ Part 4: Camera & Gallery Screen
- ✅ Part 5: Location Screen

## Git Commits

All major parts have been committed with clear commit messages:
- `feat: initialize project and install expo native apis`
- `feat: setup navigation for lab app`
- `feat: home screen with navigation buttons`
- `feat: camera and gallery with permissions and haptics`
- `feat: location access with notification feedback`

## Permission Handling

The app properly handles permissions for:
- **Camera**: Requested before taking photos
- **Media Library**: Requested before accessing gallery
- **Location**: Requested before getting GPS coordinates
- **Notifications**: Requested before scheduling notifications

All permissions are requested asynchronously and the app handles denied permissions gracefully with alert messages.

## Testing Checklist

- ✅ Camera permission requested correctly
- ✅ Gallery permission requested correctly
- ✅ Image displays after selection
- ✅ GPS permission requested correctly
- ✅ Coordinates displayed
- ✅ Notification appears
- ✅ Haptics trigger on success
- ✅ No crashes on denied permissions

## Notes

- The app uses Expo SDK 54
- Built with React Native 0.81.5
- Native features require physical device testing
- Expo Go app is required for testing
- All permissions are handled asynchronously
- Proper error handling for denied permissions

## Troubleshooting

### Camera/Gallery Not Working
- Ensure you're testing on a physical device
- Check that Expo Go app has camera/gallery permissions
- Restart the app if permissions were denied initially

### Location Not Working
- Ensure location services are enabled on your device
- Check that Expo Go app has location permissions
- Test in an area with good GPS signal

### Notifications Not Appearing
- Check notification permissions in device settings
- Ensure notifications are enabled for Expo Go app
- Some devices may require additional notification channel setup
