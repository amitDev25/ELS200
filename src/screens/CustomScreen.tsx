import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function CustomScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>HEX Command</Text>
      <TextInput
        style={styles.input}
        placeholder="F7 03 00 2A 00 04"
      />
      <Text style={styles.log}>RX / TX logs will appear here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 18, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  log: { color: '#666' },
});
