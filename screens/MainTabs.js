import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './HomeScreen';
import Contact from './pages/ContactUs';
import Stamps from './pages/Stamps';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowIcon: false,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#91513f',
      }}
    
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Stamps" component={Stamps} />
      <Tab.Screen name="Contact" component={Contact} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({ 
    tabBar: {
    backgroundColor: 'white',
    borderTopWidth: 0.5,
    borderTopColor: '#91513f',
    height: 80,
    paddingBottom: 5,
    paddingTop: 5,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: 'bold',
  },
})