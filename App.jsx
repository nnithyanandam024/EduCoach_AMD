import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppProvider, useAppContext } from './src/context/AppContext';
import RootNavigator from './src/navigation/RootNavigator';
import LoginScreen from './src/screens/LoginScreen';

/**
 * AppGate — Renders LoginScreen if not logged in, else shows main app navigation.
 * Keeps auth logic cleanly separated from navigation structure.
 */
const AppGate = () => {
  const { isLoggedIn } = useAppContext();

  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  );
};

/**
 * App — Root component. Wraps everything in AppProvider for global state.
 */
const App = () => {
  return (
    <AppProvider>
      <AppGate />
    </AppProvider>
  );
};

export default App;