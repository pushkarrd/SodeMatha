import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Contact Us</Text>
      <Text style={styles.title}>Sode Matha</Text>
      <Text style={styles.text}>Sode, Karnataka</Text>
      <Text style={styles.text}>Email: office@sodematha.in</Text>
      <TouchableOpacity onPress={() => Linking.openURL('https://maps.google.com')}>
        <Text style={styles.mapLink}>View on Google Maps</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Udupi Matha</Text>
      <Text style={styles.text}>Udupi, Karnataka</Text>
      <Text style={styles.text}>Email: udupi@sodematha.in</Text>
      <TouchableOpacity onPress={() => Linking.openURL('https://maps.google.com')}>
        <Text style={styles.mapLink}>View on Google Maps</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f8f8' },
  header: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#b71c1c', alignSelf: 'center' },
  title: { fontSize: 16, fontWeight: 'bold', marginTop: 16, color: '#333' },
  text: { fontSize: 14, color: '#555' },
  mapLink: { color: 'blue', textDecorationLine: 'underline', marginTop: 6, marginBottom: 12 },
});
