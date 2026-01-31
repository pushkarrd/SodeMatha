import { Tabs } from 'expo-router';
import AuthScreen from '../src/features/authentication/AuthScreen';

export default function AppEntry() {
  // TODO: Replace with real authentication state
  const isAuthenticated = false; // Set to true to skip auth for now

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  return <Tabs />;
}
