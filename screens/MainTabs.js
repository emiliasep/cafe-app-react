import React from 'react';
import { StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './HomeScreen';
import Contact from './pages/ContactUs';
import Stamps from './pages/Stamps';
import Ionicons from '@expo/vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowIcon: true,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#91513f',
      }}
    
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons 
              name={focused ? 'home' : 'home-outline'} 
              size={size} 
              color={color} 
            />
          ),
        }}/>
      <Tab.Screen name="Stamps" component={Stamps}
      options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons 
              name={focused ? 'cafe' : 'cafe-outline'} 
              size={size} 
              color={color} 
            />
          ),
        }} />
      <Tab.Screen name="Contact" component={Contact} 
      options={{
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons 
              name={focused ? 'call' : 'call-outline'} 
              size={size} 
              color={color} 
            />
          ),
        }}/>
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