import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './components/HomeScreen.js';
import SwitchableTabs from './components/SwitchableTabs.js';
import { PaperProvider } from 'react-native-paper';
import DashboardScreen from './components/DashboardScreen.js';
import BarcodeScanner from './components/BarcodeScanner.js';
import ProductDetails from './components/ProductDetails.js';
import HistoryScreen from './components/HistoryScreen.js';
import StatsScreen from './components/StatsScreen.js';
import SettingScreen from './components/SettingScreen.js';
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase.js';
import { View, ActivityIndicator } from 'react-native';
import PrivacyPolicyScreen from './components/PrivacyPolicyScreen.js';
import TermsConditionsScreen from './components/TermsConditionsScreen.js';
import AboutScreen from './components/AboutScreen.js';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // useEffect(() => {
  //   const unsubscribe = onAuthStateChanged(auth, (user) => {
  //     if(user) {
  //       setUser(user);
  //     }
  //     else{
  //       setUser(null);
  //     }
  //     setLoading(false);
  //   })
  //   return () => unsubscribe();
  // }, [])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    })
    return () => unsubscribe();
  }, [])

  //now decide where we need to navigate the user based on the user state 
  if (loading) {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // if (user) {
  //   return (
  //     <PaperProvider>
  //       <Stack.Screen
  //         name="DashboardScreen"
  //         component={DashboardScreen}
  //         options={{ headerShown: false }}
  //       />
  //     </PaperProvider>
  //   )
  // }
  // else {
  //   return (
  //     <PaperProvider>
  //       <Stack.Screen
  //         name="Home"
  //         component={HomeScreen}
  //         options={{ headerShown: false }}
  //       />
  //     </PaperProvider>
  //   )
  // }



  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator>
    {user ? (
     <>
      <Stack.Screen
        name="DashboardScreen"
        component={DashboardScreen}
        options={{ headerShown: false }}
      />
       <Stack.Screen
            name="BarcodeScanner"
            component={BarcodeScanner}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="ProductDetails"
            component={ProductDetails}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="HistoryScreen"
            component={HistoryScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="StatsScreen"
            component={StatsScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="SettingScreen"
            component={SettingScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PrivacyPolicyScreen"
            component={PrivacyPolicyScreen}
            options={{ headerShown: false }}
          />
           <Stack.Screen
            name="TermsConditionsScreen"
            component={TermsConditionsScreen}
            options={{ headerShown: false }}
          />
           <Stack.Screen
            name="AboutScreen"
            component={AboutScreen}
            options={{ headerShown: false }}
          />
          
     </>
    ) : (
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
    )}
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  )
}
// A navigator is react componnet that decides how to render the screens defined by user
//It contain screen elements as it children to defined which screen is configure to which one 
//NavigatorContainer is a component which is responsible to manage all the navigation states and navigation tree. 
