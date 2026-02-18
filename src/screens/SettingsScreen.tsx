import React from 'react';
import { ScrollView } from 'react-native';
import ChannelCard from '../components/ChannelCard';

export default function SettingsScreen() {
  return (
    <ScrollView>
      <ChannelCard channel={1} />
      <ChannelCard channel={2} />
    </ScrollView>
  );
}
