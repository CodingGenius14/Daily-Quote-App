# Daily Quotes App - Copilot Instructions

## Project Overview
A React Native/Expo app that displays daily inspirational quotes with favorites functionality.

## Tech Stack
- React Native 0.73
- Expo 51
- React Navigation (bottom tab navigation)
- AsyncStorage for local persistence
- No external UI library (using React Native built-ins)

## Project Structure
```
src/
  screens/        - Main and Favorites screens
  components/     - Reusable UI components
  utils/          - Quote data and async storage helpers
App.js            - Navigation setup
```

## Key Features
- Display daily quote (persists across day)
- Share quotes
- Save favorites with AsyncStorage
- View all saved favorite quotes
- Clean UI without gradients

## Setup Commands
```bash
npm install
expo start
# Then use Expo Go app to scan QR code
```

## Development Status
✓ Project scaffolded and configured
- Building screens, components, and utilities
- Implementing async storage
- Testing functionality
