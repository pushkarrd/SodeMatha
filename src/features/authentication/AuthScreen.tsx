import React, { useState } from 'react';
import { View } from 'react-native';
import AuthenticationFlow from './AuthenticationFlow';

export default function AuthScreen({ navigation }: any) {
  const [authenticated, setAuthenticated] = useState(false);

  if (!authenticated) {
    return <AuthenticationFlow onAuthenticated={() => setAuthenticated(true)} />;
  }

  // TODO: Replace with navigation to Home screen after authentication
  return <View />;
}
