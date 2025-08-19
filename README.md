# Expo NativeWind Boilerplate

A modern iOS-only Expo app boilerplate with TypeScript and Tailwind CSS v4 using NativeWind.

## 🚀 Features

- **Expo SDK 53** - Latest Expo managed workflow
- **TypeScript** - Full TypeScript support
- **NativeWind v4** - Tailwind CSS for React Native
- **Tailwind CSS v4** - Latest Tailwind with all utilities
- **iOS Only** - Optimized for iOS development
- **Metro Bundler** - Fast bundling with Metro
- **React Native Reanimated** - Smooth animations
- **Safe Area Context** - Proper safe area handling

## 📦 What's Included

- ✅ Expo managed workflow
- ✅ TypeScript configuration
- ✅ NativeWind setup with Tailwind CSS v4
- ✅ Metro bundler configuration
- ✅ Babel configuration with worklets plugin
- ✅ iOS-only platform targeting
- ✅ TypeScript definitions for NativeWind
- ✅ Pre-configured app structure

## 🛠️ Setup

1. **Clone or download this boilerplate**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start development:**
   ```bash
   npx expo start    # Start Expo development server
   npm start         # Alternative: start Expo development server
   npm run ios       # Run on iOS simulator
   npm run web       # Run on web browser
   ```

## 📱 Development

### Available Scripts

- `npx expo start` - Start Expo development server (recommended)
- `npm start` - Start Expo development server (alternative)
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run on web browser

### Project Structure

```
├── App.tsx                 # Main app component
├── global.css             # Tailwind CSS imports
├── tailwind.config.js     # Tailwind configuration
├── babel.config.js        # Babel configuration
├── metro.config.js        # Metro bundler config
├── app.json              # Expo app configuration
├── package.json          # Dependencies and scripts
└── nativewind-env.d.ts   # TypeScript definitions
```

## 🎨 Using Tailwind CSS

This boilerplate uses NativeWind to bring Tailwind CSS to React Native. You can use all Tailwind utilities directly in your components:

```tsx
import { Text, View } from 'react-native';

export default function MyComponent() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Hello Tailwind!
      </Text>
    </View>
  );
}
```

## 🔧 Configuration

### Tailwind CSS
The `tailwind.config.js` is pre-configured with NativeWind preset and includes all your component files.

### Metro Bundler
Metro is configured to process the global CSS file and support NativeWind.

### TypeScript
Full TypeScript support with NativeWind type definitions included.

## 📝 Customization

1. **Update app name and bundle identifier** in `app.json`
2. **Modify the main component** in `App.tsx`
3. **Add your own components** in a `components/` directory
4. **Customize Tailwind theme** in `tailwind.config.js`

## 🚀 Deployment

This boilerplate is ready for:
- iOS App Store deployment
- Web deployment
- Development and testing

## 📄 License

This boilerplate is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Ready to build amazing iOS apps with TypeScript and Tailwind CSS!** 🎉
