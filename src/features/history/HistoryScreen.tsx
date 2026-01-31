import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// TODO: Replace with real data from backend or sodematha.in
const GURUS = [
  {
    id: '1',
    name: 'Sri Sri Vishwothama Theertha Swamiji',
    photo: require('../../../assets/swami2.png'),
    ashramaGuru: 'Sri Guru Name',
    ashramaShishya: 'Sri Shishya Name',
    peethaTimeline: '1990–2020',
    description: 'Detailed description about the Guru.',
    poorvashrama: 'Poorvashrama Name',
    aaradhane: '2026-01-31',
    keyWorks: 'Key works here',
    vrindavanaLocation: 'https://maps.google.com',
    vrindavanaAddress: 'Address here',
  },
  {
    id: '2',
    name: 'Sri Sri Vishwavallabha Theertha Swamiji',
    photo: require('../../../assets/swami1.png'),
    ashramaGuru: 'Sri Guru Name',
    ashramaShishya: 'Sri Shishya Name',
    peethaTimeline: '2020–Present',
    description: 'Detailed description about the Guru.',
    poorvashrama: 'Poorvashrama Name',
    aaradhane: '2026-01-31',
    keyWorks: 'Key works here',
    vrindavanaLocation: 'https://maps.google.com',
    vrindavanaAddress: 'Address here',
  },
];

const BHOOTARAJARU = {
  photo: require('../../../assets/sodelogo.png'), // Replace with actual Bhootarajaru image
  description: 'Description about Sri Bhootarajaru.',
};

export default function HistoryScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>History of Sri Matha</Text>
      {/* TODO: Replace with content from sodematha.in */}
      <Text style={styles.text}>Sri Matha has a rich history...</Text>
      <Text style={styles.header}>Guru Parampara</Text>
      {GURUS.map(guru => (
        <TouchableOpacity key={guru.id} style={styles.guruCard}>
          <Image source={guru.photo} style={styles.guruPhoto} />
          <View style={{ flex: 1 }}>
            <Text style={styles.guruName}>{guru.name}</Text>
            <Text style={styles.guruDetail}>Ashrama Guru: {guru.ashramaGuru}</Text>
            <Text style={styles.guruDetail}>Ashrama Shishya: {guru.ashramaShishya}</Text>
            <Text style={styles.guruDetail}>Peetha: {guru.peethaTimeline}</Text>
            <Text style={styles.guruDetail}>Poorvashrama: {guru.poorvashrama}</Text>
            <Text style={styles.guruDetail}>Aaradhane: {guru.aaradhane}</Text>
            <Text style={styles.guruDetail}>Key Works: {guru.keyWorks}</Text>
            <Text style={styles.guruDetail}>Vrindavana: <Text style={styles.link} onPress={() => {}}>{guru.vrindavanaAddress}</Text></Text>
          </View>
        </TouchableOpacity>
      ))}
      <Text style={styles.header}>Sri Bhootarajaru</Text>
      <View style={styles.guruCard}>
        <Image source={BHOOTARAJARU.photo} style={styles.guruPhoto} />
        <Text style={styles.text}>{BHOOTARAJARU.description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#b71c1c' },
  text: { fontSize: 15, marginBottom: 10 },
  guruCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 12, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  guruPhoto: { width: 70, height: 70, borderRadius: 35, marginRight: 12, resizeMode: 'cover', borderWidth: 2, borderColor: '#eee' },
  guruName: { fontSize: 16, fontWeight: 'bold', marginBottom: 2 },
  guruDetail: { fontSize: 13, color: '#444' },
  link: { color: 'blue', textDecorationLine: 'underline' },
});
