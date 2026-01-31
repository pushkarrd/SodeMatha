import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Calendar } from 'react-native-calendars';

const TABS = ['Today', 'Aradane', 'Ekadashi', 'Festivals', 'Tarpana'];

const PANCHANGA_DATA = {
  '2026-01-31': {
    sunrise: '06:10',
    sunset: '18:15',
    samvatsara: 'Krodhi Nama Samvatsara',
    details: [
      { label: 'Ayana', value: 'Uttarayana' },
      { label: 'Rutu', value: 'Vasant' },
      { label: 'Masa', value: 'Chaitra' },
      { label: 'Paksha', value: 'Krishna' },
      { label: 'Tithi', value: 'Amavasya (1)' },
      { label: 'Vasara', value: 'Saumya vasara' },
      { label: 'Nakshatra', value: 'Bharani' },
      { label: 'Yoga', value: 'Soubhagya' },
      { label: 'Karana', value: 'Nagavan' },
      { label: 'Masa niyamaka', value: 'Shri padmi vishnu' },
    ],
  },
};

export default function PanchangaScreen() {
  const [selectedTab, setSelectedTab] = useState('Today');
  const [selectedDate, setSelectedDate] = useState('2026-01-31');
  const data = PANCHANGA_DATA[selectedDate];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Panchanga</Text>
      <View style={styles.tabRow}>
        {TABS.map(tab => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, selectedTab === tab && styles.tabActive]}
            onPress={() => setSelectedTab(tab)}>
            <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Calendar
        current={selectedDate}
        onDayPress={day => setSelectedDate(day.dateString)}
        markedDates={{ [selectedDate]: { selected: true, selectedColor: '#b71c1c' } }}
        style={styles.calendar}
      />
      {data && (
        <View style={styles.panchangaCard}>
          <Text style={styles.samvatsara}>{data.samvatsara}</Text>
          <View style={styles.sunRow}>
            <Text>🌅 {data.sunrise}</Text>
            <Text>🌇 {data.sunset}</Text>
          </View>
          <View style={styles.detailsGrid}>
            {data.details.map((item, idx) => (
              <View key={idx} style={styles.detailCell}>
                <Text style={styles.detailLabel}>{item.label}</Text>
                <Text style={styles.detailValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8', padding: 8 },
  header: { fontSize: 22, fontWeight: 'bold', color: '#b71c1c', marginVertical: 8, alignSelf: 'center' },
  tabRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 8 },
  tab: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, backgroundColor: '#eee', marginHorizontal: 2 },
  tabActive: { backgroundColor: '#b71c1c' },
  tabText: { color: '#333', fontWeight: 'bold' },
  tabTextActive: { color: '#fff' },
  calendar: { borderRadius: 8, marginBottom: 8 },
  panchangaCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginVertical: 8, elevation: 2 },
  samvatsara: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 6, alignSelf: 'center' },
  sunRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  detailsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  detailCell: { width: '48%', marginBottom: 8, backgroundColor: '#f0f4ff', borderRadius: 6, padding: 8 },
  detailLabel: { fontSize: 13, color: '#555' },
  detailValue: { fontSize: 15, fontWeight: 'bold', color: '#222' },
});
