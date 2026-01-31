import React from 'react';
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// TODO: Replace with actual assets and data from admin/backend
const LOGO = require('../../../assets/sodelogo.png');
const SWAMIJI1 = require('../../../assets/swami1.png');
const SWAMIJI2 = require('../../../assets/swami2.png');

const ANNOUNCEMENTS = [
  { id: '1', title: 'Sri Rama Navami Celebrations and Sri Kavindrateertha Aaradhana', date: '2024-04-15 18:30', flag: true },
  { id: '2', title: 'Samooohika Upanayana on 15th April 2024 - UM Bengaluru', date: '2024-03-28 18:30', flag: false },
  { id: '3', title: 'Order Krodhi Nama Samvatsara (2024-2025) Panchanga', date: '2024-02-21 18:30', flag: false },
];

const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://instagram.com', icon: '📸' },
  { name: 'Facebook', url: 'https://facebook.com', icon: '📘' },
  { name: 'YouTube', url: 'https://youtube.com', icon: '▶️' },
  { name: 'WhatsApp', url: 'https://wa.me', icon: '🟢' },
];

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topRow}>
        <Image source={LOGO} style={styles.logo} />
        <Image source={SWAMIJI1} style={styles.swamiji} />
        <Image source={SWAMIJI2} style={styles.swamiji} />
      </View>
      <Text style={styles.header}>Sode Sri Vadiraja Matha</Text>

      {/* News/Announcements Section */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>News & Updates</Text>
        {ANNOUNCEMENTS.map(item => (
          <View key={item.id} style={styles.announcementCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.announcementTitle}>{item.title}</Text>
              {item.flag && <Text style={styles.flag}>🚩</Text>}
            </View>
            <Text style={styles.announcementDate}>Posted On: {item.date}</Text>
          </View>
        ))}
      </View>

      {/* Darshana & Prasada Timings */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Darshana & Prasada Timings</Text>
        <Text>Morning: 6:00 AM - 8:00 AM</Text>
        <Text>Evening: 6:00 PM - 8:00 PM</Text>
      </View>

      {/* Social Links */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Follow Us</Text>
        <View style={styles.socialRow}>
          {SOCIAL_LINKS.map(link => (
            <TouchableOpacity key={link.name} onPress={() => Linking.openURL(link.url)} style={styles.socialIcon}>
              <Text style={{ fontSize: 24 }}>{link.icon}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 12, backgroundColor: '#f8f8f8' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginTop: 8, marginBottom: 8 },
  logo: { width: 90, height: 90, marginHorizontal: 8, resizeMode: 'contain' },
  swamiji: { width: 90, height: 90, borderRadius: 45, marginHorizontal: 8, resizeMode: 'cover', borderWidth: 2, borderColor: '#eee' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 8, color: '#b71c1c' },
  sectionCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginVertical: 8, width: '98%', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#333' },
  announcementCard: { backgroundColor: '#f0f4ff', borderRadius: 8, padding: 10, marginBottom: 8 },
  announcementTitle: { fontSize: 15, fontWeight: '600', flex: 1 },
  flag: { marginLeft: 6, fontSize: 16 },
  announcementDate: { fontSize: 12, color: '#666', marginTop: 2 },
  // No welcome image/text per PRD
  socialRow: { flexDirection: 'row', marginTop: 8, justifyContent: 'center' },
  socialIcon: { marginHorizontal: 14 },
});
