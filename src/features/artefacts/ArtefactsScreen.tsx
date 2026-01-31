import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

// TODO: Replace with real artefact/publication data
const ARTEFACTS = [
  { id: '1', title: 'Pravachana Audio', type: 'audio', file: 'pravachana.mp3' },
  { id: '2', title: 'Reference Material', type: 'pdf', file: 'reference.pdf' },
  { id: '3', title: 'Publication', type: 'text', file: 'publication.txt' },
];

export default function ArtefactsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Artefacts & Publications</Text>
      {ARTEFACTS.map(item => (
        <TouchableOpacity key={item.id} style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.type}>{item.type.toUpperCase()}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  header: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#b71c1c', alignSelf: 'center' },
  card: { backgroundColor: '#fff', borderRadius: 10, marginBottom: 12, alignItems: 'center', padding: 16, elevation: 2 },
  title: { fontSize: 16, color: '#333', fontWeight: 'bold' },
  type: { fontSize: 13, color: '#888', marginTop: 4 },
});
