import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

interface MobileInputProps {
  onSubmit: (mobile: string) => void;
}

export default function MobileInput({ onSubmit }: MobileInputProps) {
  const [mobile, setMobile] = useState('');
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter Mobile Number</Text>
      <TextInput
        style={styles.input}
        keyboardType="phone-pad"
        maxLength={10}
        value={mobile}
        onChangeText={setMobile}
        placeholder="10-digit mobile number"
      />
      <Button
        title="Send OTP"
        onPress={() => onSubmit(mobile)}
        disabled={mobile.length !== 10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  label: { fontSize: 18, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, width: '80%', marginBottom: 16 },
});
