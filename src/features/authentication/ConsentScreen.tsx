import React, { useState } from 'react';
import { Button, CheckBox, ScrollView, StyleSheet, Text, View } from 'react-native';

interface ConsentScreenProps {
  onAccept: () => void;
}

export default function ConsentScreen({ onAccept }: ConsentScreenProps) {
  const [accepted, setAccepted] = useState(false);
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Consent Required</Text>
      <Text style={styles.text}>Please read and accept the Privacy Policy and Terms & Conditions to continue.</Text>
      <Text style={styles.link}>[Privacy Policy]</Text>
      <Text style={styles.link}>[Terms & Conditions]</Text>
      <View style={styles.checkboxRow}>
        <CheckBox value={accepted} onValueChange={setAccepted} />
        <Text style={styles.checkboxLabel}>I accept and give my consent</Text>
      </View>
      <Button title="Continue" onPress={onAccept} disabled={!accepted} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  text: { fontSize: 16, marginBottom: 12, textAlign: 'center' },
  link: { color: 'blue', textDecorationLine: 'underline', marginBottom: 8 },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  checkboxLabel: { marginLeft: 8 },
});
