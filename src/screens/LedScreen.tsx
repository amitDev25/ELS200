import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function LedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>ELS200+</Text>

      <View style={styles.grid}>
        {[4,3,2,1].map((n) => (
          <View key={n} style={styles.row}>
            <View style={styles.box} />
            <View style={[styles.box, n === 2 && styles.red]} />
            <Text style={styles.label}>{n}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center' },
  title: { color: '#fff', fontSize: 24, marginVertical: 20 },
  grid: { width: '80%' },
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
  box: {
    width: 50,
    height: 50,
    backgroundColor: '#555',
    borderRadius: 8,
    marginRight: 15,
  },
  red: { backgroundColor: 'red' },
  label: { color: '#fff', fontSize: 18 },
});
