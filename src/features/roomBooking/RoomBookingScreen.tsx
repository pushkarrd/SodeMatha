import React, { useState } from 'react';
import { Alert, Button, CheckBox, StyleSheet, Text, TextInput, View } from 'react-native';

export default function RoomBookingScreen() {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [consent, setConsent] = useState(false);

  const handleSubmit = () => {
    if (!name || !date || !consent) {
      Alert.alert('Please fill all fields and give consent.');
      return;
    }
    // TODO: Send booking email to office@sodematha.in
    Alert.alert('Booking submitted!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Room Booking (Sode)</Text>
      <TextInput
        style={styles.input}
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Date (YYYY-MM-DD)"
        value={date}
        onChangeText={setDate}
      />
      <View style={styles.checkboxRow}>
        <CheckBox value={consent} onValueChange={setConsent} />
        <Text style={styles.checkboxLabel}>Allow data storage?</Text>
      </View>
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f8f8' },
  header: { fontSize: 20, fontWeight: 'bold', marginVertical: 12, color: '#b71c1c', alignSelf: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 12, backgroundColor: '#fff' },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  checkboxLabel: { marginLeft: 8 },
});
