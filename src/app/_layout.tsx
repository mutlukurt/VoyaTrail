import React from 'react';
import { Stack } from 'expo-router';
import { PhoneFrame } from '@/components/PhoneFrame';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FavoritesProvider } from '@/context/FavoritesContext';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <PhoneFrame>
            <Stack
              screenOptions={{
                headerShown: false,
                animation: 'fade',
              }}
            >
              <Stack.Screen name="index" />
              <Stack.Screen name="onboarding" />
              <Stack.Screen name="login" />
              <Stack.Screen name="signup" />
              <Stack.Screen name="explore" />
              <Stack.Screen name="saved" />
              <Stack.Screen name="profile" />
              <Stack.Screen name="destination/[id]" />
              <Stack.Screen name="booking/[id]" />
              <Stack.Screen name="confirmation" />
            </Stack>
        </PhoneFrame>
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}

