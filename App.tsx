// App.tsx
import React from 'react';
// TUJUAN 2: Import komponen inti navigasi
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';

// Menginisialisasi fungsi pembuat Stack
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // TUJUAN 2: NavigationContainer WAJIB menjadi pembungkus paling luar aplikasi.
    // Ini hanya boleh dipanggil satu kali di seluruh proyek.
    <NavigationContainer>
      
      {/* TUJUAN 1 & 2: Stack.Navigator mendefinisikan mode tumpukan.
        initialRouteName menentukan layar apa yang pertama kali terbuka saat aplikasi berjalan.
      */}
      <Stack.Navigator initialRouteName="Home">
        
        {/* Mendaftarkan layar Home. Name="Home" adalah nama unik untuk dipanggil di fungsi navigate() */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Katalog Utama' }} // options.title mengubah teks di header bawaan
        />
        
        {/* Mendaftarkan layar Detail */}
        <Stack.Screen 
          name="Detail" 
          component={DetailScreen} 
          options={{ title: 'Informasi Produk' }} 
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}