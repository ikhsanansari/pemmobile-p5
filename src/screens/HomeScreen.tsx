// src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

// TUJUAN 3 & 4: Menerima objek 'navigation' bawaan dari React Navigation.
// Objek ini memiliki fungsi .navigate() untuk pindah layar.
const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Produk</Text>

      {/* TUJUAN 4: Mengirim Data (Passing Params) */}
      <View style={styles.buttonContainer}>
        <Button
          title="Lihat Laptop ROG"
          onPress={() => {
            // navigation.navigate('NamaScreenTujuan', { DataYangDikirim })
            // Saat tombol ditekan, kita pindah ke layar 'Detail' dan 'menyelundupkan' 
            // data berupa objek { productId, productName }
            navigation.navigate('Detail', {
              productId: 101,
              productName: 'Laptop ROG'
            });
          }}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Lihat MacBook Pro M2"
          onPress={() => {
            navigation.navigate('Detail', {
              productId: 202,
              productName: 'MacBook Pro M2'
            });
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  buttonContainer: { marginBottom: 15, width: '80%' }
});

export default HomeScreen;