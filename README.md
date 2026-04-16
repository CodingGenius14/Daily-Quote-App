# Daily Quotes App

A React Native app built with Expo that displays daily inspirational quotes with the ability to save and manage favorites.

## Features

✨ **Daily Quote** - A fresh inspirational quote every day, persisting throughout the day
❤️ **Save Favorites** - Add quotes to your favorites list for future inspiration
📤 **Share Quotes** - Share quotes with friends and family
⭐ **Manage Favorites** - View, organize, and remove your saved favorite quotes
🎨 **Clean Design** - Simple, distraction-free user interface

## Tech Stack

- **React Native 0.73** - Cross-platform mobile framework
- **Expo 51** - Managed React Native platform
- **React Navigation** - Bottom tab navigation
- **AsyncStorage** - Local data persistence for favorites

## Project Structure

```
daily-quotes/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js          # Daily quote display
│   │   └── FavoritesScreen.js     # Saved favorites view
│   ├── components/                # Reusable UI components
│   └── utils/
│       ├── quoteData.js           # Quote database and daily logic
│       └── storage.js             # AsyncStorage methods for favorites
├── App.js                         # Navigation setup
├── app.json                       # Expo configuration
├── package.json                   # Dependencies
└── .babelrc                       # Babel configuration
```

## Installation & Setup

### Prerequisites

- Node.js 16+ installed
- Expo Go app on your phone (or Android Emulator/iOS Simulator)

### Steps

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the Expo server**

   ```bash
   npm start
   ```

3. **Connect using Expo Go**
   - Scan the QR code with your phone's camera (iPhone) or Expo Go app (Android)
   - The app will open in Expo Go

4. **Or run on emulator**
   ```bash
   npm run android  # Android Emulator
   npm run ios      # iOS Simulator (macOS only)
   ```

## Usage

### Home Screen (Today Tab)

- View the daily quote automatically assigned for the day
- Add/remove from favorites by tapping the heart button
- Share the quote with others
- Navigate to your saved favorites

### Favorites Screen (Favorites Tab)

- View all your saved favorite quotes
- Share any favorite quote
- Remove quotes you no longer want
- Pull down to refresh the list

## Features in Detail

### Daily Quote Logic

- The same quote displays throughout the entire day
- A new quote appears at midnight
- Quotes are selected based on the day of the year
- Your favorites persist even after closing the app

### Favorites Management

- Quotes are saved using AsyncStorage (local device storage)
- No internet connection needed to view saved favorites
- All data is stored locally on your device

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android Emulator
- `npm run ios` - Run on iOS Simulator (macOS only)
- `npm run web` - Run on web browser

## Future Enhancements

- Custom quote categories
- Quote of the week/month notifications
- Dark mode support
- Quote search functionality
- Export favorites to PDF
- Multiple languages support

## License

This project is open source and available under the MIT License.
