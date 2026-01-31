import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// TODO: Replace with real branch data from sodematha.in
const BRANCHES = [
  { id: '1', name: 'Sode Matha, Sode', address: 'Sode, Karnataka', contact: '+91-1234567890', map: 'https://maps.google.com' },
  { id: '2', name: 'Sode Matha, Udupi', address: 'Udupi, Karnataka', contact: '+91-9876543210', map: 'https://maps.google.com' },
];

export default function BranchDictionaryScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Branch Dictionary</Text>
      {BRANCHES.map(branch => (
        <View key={branch.id} style={styles.card}>
          <Text style={styles.name}>{branch.name}</Text>
          <Text style={styles.address}>{branch.address}</Text>
          <Text style={styles.contact}>{branch.contact}</Text>
          <TouchableOpacity onPress={() => Linking.openURL(branch.map)}>
            <Text style={styles.mapLink}>View on Map</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  header: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#b71c1c', alignSelf: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 10, marginBottom: 12, padding: 16, elevation: 2 },
  name: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  address: { fontSize: 14, color: '#555' },
  contact: { fontSize: 13, color: '#888' },
  mapLink: { color: 'blue', textDecorationLine: 'underline', marginTop: 6 },
});
