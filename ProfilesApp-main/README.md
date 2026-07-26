# Profiles Directory App

**Student ID:** 220408051  
**Name:** Ahmet Ata Özdemir

## Project Overview

This is a React Native application that communicates with a local Express.js server. The app fetches profile data from an API, displays it in a paginated list, and navigates to a profile detail screen where additional data is loaded dynamically. This project focuses on asynchronous operations, API integration, pagination, navigation, and environment variables.

## Project Structure

```
ProfilesApp/
├── App.js                          # Main app component with navigation
├── .env                            # Environment variables (API base URL)
├── .env.example                    # Example environment file
├── api/
│   └── client.js                   # Axios API client with error handling
├── screens/
│   ├── ProfilesListScreen.js       # List screen with pagination
│   └── ProfileDetailScreen.js     # Detail screen with dynamic loading
├── ProfilesServer/                 # Express.js backend server
│   ├── server.js                   # Server implementation
│   ├── package.json                # Server dependencies
│   └── README.md                   # Server documentation
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## Prerequisites

- Node.js and npm installed
- Expo Go installed on your device
- The Express.js API server (ProfilesServer) running locally
- Both devices (computer and phone) on the same WiFi network

## Server Setup

1. Navigate to the ProfilesServer directory:
```bash
cd ProfilesServer
```

2. Install server dependencies:
```bash
npm install
```

3. Start the server:
```bash
node server.js
```

The server will run on `http://localhost:3000` and listen on all network interfaces (`0.0.0.0`) to allow connections from your phone.

4. Find your computer's IP address:
   - **Mac/Linux**: `ifconfig | grep "inet "` or `ip addr show`
   - **Windows**: `ipconfig`
   - Look for an address like `192.168.x.x` or `10.0.x.x`

5. Test the server from your phone's browser:
```
http://<YOUR_IP>:3000/profiles?page=1&limit=5
```

Replace `<YOUR_IP>` with your actual IP address. You should see JSON data.

## App Setup

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/ProfilesApp.git
cd ProfilesApp
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update `.env` with your IP address:
   ```
   EXPO_PUBLIC_API_BASE_URL=http://192.168.1.100:3000
   ```
   - **Important**: Do NOT use `localhost` or `127.0.0.1` - use your actual IP address
   - Both devices must be on the same WiFi network

4. Start the Expo development server:
```bash
npx expo start
```

5. Run on your device:
   - Press `a` to open on Android emulator
   - Press `i` to open on iOS simulator
   - Scan the QR code with Expo Go app on your physical device

## Features

- **Pagination**: Infinite scroll with automatic loading of more profiles
- **Profile Details**: Navigate to detailed view with full profile information
- **Error Handling**: Comprehensive error handling with retry functionality
- **Pull-to-Refresh**: Refresh the list by pulling down
- **Loading States**: Visual feedback during data fetching
- **Empty States**: Graceful handling of empty data
- **Network Error Handling**: Timeout and connection error management

## API Endpoints

The app communicates with the Express.js server using the following endpoints:

- `GET /profiles?page=1&limit=10` - Get paginated list of profiles
- `GET /profiles/:id` - Get profile details by ID

## Dependencies

- `expo`: Expo SDK 54
- `axios`: HTTP client for API requests
- `@react-navigation/native`: Navigation library
- `@react-navigation/native-stack`: Stack navigator
- `react-native-screens`: Native screen components
- `react-native-safe-area-context`: Safe area handling

## Lab Parts Completed

- ✅ Part 1: Project Setup & Environment Variables
- ✅ Part 2: Navigation Setup
- ✅ Part 3: Fetching Profiles List (Pagination)
- ✅ Part 4: Profile Detail Screen (Dynamic API Call)
- ✅ Part 5: Enhanced Error Handling & Edge Cases

## Git Commits

All major parts have been committed with clear commit messages:
- `feat: project setup with axios and environment variables`
- `feat: setup stack navigation for profiles`
- `feat: fetch and display paginated profiles list`
- `feat: fetch and display profile details`
- `feat: add comprehensive error handling and edge cases`

## IP Configuration

**Current IP Address**: `192.168.107.37`

This IP address is configured in the `.env` file. If your network changes, update the IP address in `.env` and restart the Expo server.

## Troubleshooting

### Network Request Failed
- Verify phone and computer are on the same WiFi network
- Check IP address is correct in `.env`
- Don't use `localhost` or `127.0.0.1`
- Restart Expo with: `npx expo start --clear`

### Cannot Connect to Server
- Ensure Express server is running
- Check firewall isn't blocking port 3000
- Test server from phone browser first

### Profiles Not Loading
- Check API endpoint paths match server routes
- Verify response format matches expected structure
- Check console logs for errors

## Notes

- The app uses Expo SDK 54
- Built with React Native 0.81.5
- API timeout is set to 10 seconds
- Server must be running before starting the app
- Both devices must be on the same WiFi network
