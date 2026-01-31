import React, { useState } from 'react';
import { Alert, Button, CheckBox, StyleSheet, Text, TextInput, View } from 'react-native';

export default function SevasScreen() {
  const [name, setName] = useState('');
  const [seva, setSeva] = useState('');
  const [consent, setConsent] = useState(false);

  const handleSubmit = () => {
    if (!name || !seva || !consent) {
      Alert.alert('Please fill all fields and give consent.');
      return;
    }
    // TODO: Payment integration and DB update
    Alert.alert('Seva booking submitted!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sevas in Sode</Text>
      <TextInput
        style={styles.input}
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Seva Name"
        value={seva}
        onChangeText={setSeva}
      />
      <View style={styles.checkboxRow}>
        <CheckBox value={consent} onValueChange={setConsent} />
        <Text style={styles.checkboxLabel}>Consent to store data</Text>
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
