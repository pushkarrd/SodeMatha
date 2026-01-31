import React from 'react';
import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

// TODO: Integrate with real Panchanga/calendar data and filters
const EVENTS = [
  { id: '1', title: 'Aradhana', date: '2026-02-10', type: 'Aradhana' },
  { id: '2', title: 'Paryaya', date: '2026-03-15', type: 'Paryaya' },
  { id: '3', title: 'Festival', date: '2026-04-01', type: 'Festival' },
];

export default function CalendarScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Event Calendar (Panchanga)</Text>
      {/* TODO: Add calendar UI, filters, and notifications */}
      {EVENTS.map(event => (
        <View key={event.id} style={styles.eventCard}>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <Text style={styles.eventDate}>{event.date}</Text>
          <Text style={styles.eventType}>{event.type}</Text>
        </View>
      ))}
      <Button title="Show Filters" onPress={() => {}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#b71c1c' },
  eventCard: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  eventTitle: { fontSize: 16, fontWeight: 'bold' },
  eventDate: { fontSize: 14, color: '#444' },
  eventType: { fontSize: 13, color: '#888' },
});
