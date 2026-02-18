import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function ConfigScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuration</Text>

      <TextInput style={styles.input} placeholder="Conductivity Sensitive" />
      <TextInput style={styles.input} placeholder="Fault Delay (ms)" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, marginBottom: 20 },
  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
});
