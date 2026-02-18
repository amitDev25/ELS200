import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import LedScreen from '../screens/LedScreen';
import CustomScreen from '../screens/CustomScreen';
import ConfigScreen from '../screens/ConfigScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="LED"
        component={LedScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Icon name="lightbulb" color={color} size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="Custom"
        component={CustomScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Icon name="code-tags" color={color} size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="Config"
        component={ConfigScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Icon name="cog" color={color} size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Icon name="tune" color={color} size={22} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
