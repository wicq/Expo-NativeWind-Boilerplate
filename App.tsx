import "./global.css";
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500 mb-4">
        Expo NativeWind Boilerplate
      </Text>
      <Text className="text-base text-gray-600 text-center px-8">
        Ready to build your iOS app with TypeScript and Tailwind CSS!
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}
