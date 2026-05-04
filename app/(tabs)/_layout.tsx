import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { useTheme } from '@/hooks/useTheme'

const TabLayout = () => {
    const theme = useTheme();
    
  return (
    <Tabs  screenOptions={{
        
        
        headerTintColor: theme.PrimaryTextColor,
        headerTitleStyle: {
            color: theme.PrimaryTextColor,
        },
        tabBarStyle: {
            backgroundColor: theme.tabBarBackgroundColor,
            borderTopColor: '#E0E0E0',
            width: '90%',
            alignSelf: 'center',
            borderRadius: 10,
            marginBottom: 30,
            height: 60,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
            elevation: 5,
        },
        tabBarActiveTintColor: theme.tabActiveColor,
        tabBarInactiveTintColor: theme.tabInactiveColor,
    }}>
        <Tabs.Screen name="index" options={{headerShown: false}}/>
        <Tabs.Screen name="settings" options={{headerShown: false}}/>
    </Tabs>
  )
}

export default TabLayout