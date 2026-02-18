import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

interface ChannelCardProps {
  channel: number | string;
}

export default function ChannelCard({ channel }: ChannelCardProps) {
  const [enabled, setEnabled] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Channel {channel}</Text>
        <Switch value={enabled} onValueChange={setEnabled} />
      </View>

      <Text style={styles.text}>
        Status: {enabled ? 'Active' : 'Inactive'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f4f4f4',
    margin: 12,
    padding: 16,
    borderRadius: 12,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 18, fontWeight: 'bold' },
  text: { marginTop: 10 },
});
