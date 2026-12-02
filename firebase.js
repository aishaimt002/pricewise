
import { initializeApp} from 'firebase/app';
// firestore 
import {getFirestore} from "firebase/firestore";
// import { getAuth } from 'firebase/auth';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyBMLoaL88N91yyBMLRSZR_5iI9p-FsBRB0',
  authDomain: 'pricewise-5f597.firebaseapp.com',
  projectId: 'pricewise-5f597',
  storageBucket: 'pricewise-5f597.firebasestorage.app',
  messagingSenderId: '576252159245',
  appId: '1:576252159245:web:fb1df1d466edc46eb8bc44',
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);