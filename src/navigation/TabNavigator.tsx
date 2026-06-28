/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import SettingsScreen from '../screens/SettingsScreen';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeStackNavigator from './HomeStackNavigator';
import ProfileStackNavigator from './ProfileStackNavigator';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#6366F1',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: { paddingBottom: 5, height: 60 },
      }}
    >
      <Tab.Screen
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color, size }: any) => (
            <Icon
              name={focused ? 'bicycle' : 'bicycle-outline'}
              size={size + 2}
              color={color}
            />
          ),
        }}
        name="HomeTab"
        component={HomeStackNavigator}
      />
      <Tab.Screen
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color, size }: any) => (
            <Icon
              name={focused ? 'person' : 'person-outline'}
              size={size + 2}
              color={color}
            />
          ),
        }}
        name="ProfileTab"
        component={ProfileStackNavigator}
      />
      <Tab.Screen
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused, color, size }: any) => (
            <Icon
              name={focused ? 'settings' : 'settings-outline'}
              size={size + 2}
              color={color}
            />
          ),
        }}
        name="SettingsTab"
        component={SettingsScreen}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
