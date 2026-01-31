import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// TODO: Replace with real gallery data and admin uploads
const PHOTOS = [
  { id: '1', uri: require('../../../assets/sodelogo.png'), title: 'Matha Logo' },
  { id: '2', uri: require('../../../assets/swami1.png'), title: 'Swamiji 1' },
  { id: '3', uri: require('../../../assets/swami2.png'), title: 'Swamiji 2' },
  { id: '4', uri: require('../../../assets/dhavala-gange.jpg'), title: 'Dhaavala Gange' },
  { id: '5', uri: require('../../../assets/images.jpeg'), title: 'Images' },
  { id: '6', uri: require('../../../assets/mutt.jpg'), title: 'Mutt' },
  { id: '7', uri: require('../../../assets/sode4.jpg'), title: 'Sode 4' },
  { id: '8', uri: require('../../../assets/sode2.jpg'), title: 'Sode 2' },
  { id: '9', uri: require('../../../assets/soe1.jpg'), title: 'Soe 1' },
  { id: '10', uri: require('../../../assets/Vishwavallabhatirtha.jpg'), title: 'Vishwavallabhatirtha' },
];

export default function GalleryScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Gallery</Text>
      <View style={styles.grid}>
        {PHOTOS.map(photo => (
          <TouchableOpacity key={photo.id} style={styles.card}>
            <Image source={photo.uri} style={styles.image} />
            <Text style={styles.title}>{photo.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  header: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#b71c1c', alignSelf: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', backgroundColor: '#fff', borderRadius: 10, marginBottom: 12, alignItems: 'center', padding: 8, elevation: 2 },
  image: { width: 120, height: 120, borderRadius: 8, marginBottom: 6, resizeMode: 'cover' },
  title: { fontSize: 14, color: '#333', textAlign: 'center' },
});
