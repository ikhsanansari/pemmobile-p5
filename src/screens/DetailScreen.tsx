// src/screens/DetailScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

// TUJUAN 4: Menerima objek 'route' untuk membaca data yang dikirim (params).
const DetailScreen = ({ route, navigation }: any) => {
  
  // Destructuring params. 
  // Kita mengambil productId dan productName dari route.params.
  // "|| {}" ditambahkan sebagai pengaman jika seandainya layar ini dibuka tanpa mengirim data.
  const { productId, productName } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.label}>ID Produk: {productId}</Text>
      <Text style={styles.title}>{productName}</Text>

      {/* TUJUAN 3: Fungsi Kembali (Pop Stack) */}
      <Button
        title="Kembali ke Daftar"
        // navigation.goBack() berfungsi membuang layar saat ini dari tumpukan (Stack),
        // sehingga pengguna otomatis kembali ke layar sebelumnya (Home).
        onPress={() => navigation.goBack()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  label: { color: '#666', fontSize: 16 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 }
});

export default DetailScreen;