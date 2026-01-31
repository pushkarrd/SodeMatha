import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

interface OTPInputProps {
  onSubmit: (otp: string) => void;
  mobile: string;
}

export default function OTPInput({ onSubmit, mobile }: OTPInputProps) {
  const [otp, setOtp] = useState('');
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter OTP sent to {mobile}</Text>
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        maxLength={6}
        value={otp}
        onChangeText={setOtp}
        placeholder="6-digit OTP"
      />
      <Button
        title="Verify OTP"
        onPress={() => onSubmit(otp)}
        disabled={otp.length !== 6}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  label: { fontSize: 18, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, width: '80%', marginBottom: 16 },
});
