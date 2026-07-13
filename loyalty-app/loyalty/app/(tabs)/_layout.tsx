import { COLORS } from '@/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Text, useWindowDimensions, View } from 'react-native';

const TabLayout = ()=> {
    const { width, height } = useWindowDimensions();
    const TabIcon = ({ name, label, size, focused }:any) => {
  return (
    <View
      style={{
        // backgroundColor: focused ? COLORS.primary : "transparent",
        // borderRadius: 25,
        width: 80,
        height: 60,
        justifyContent: "center",
        alignItems: "center",
        paddingTop:15
      }}
    >
      <Ionicons name={name} size={size} color={focused ? COLORS.primary : COLORS.grey} />
      {focused && (
        <Text style={{ color:COLORS.primary, fontSize: 12,  }}>{label}</Text>
      )}
    </View>
  );
};

  return (
   <Tabs
  screenOptions={{
    tabBarShowLabel: false,
    headerShown: false,
    tabBarActiveTintColor: COLORS.primary,
    tabBarInactiveTintColor: COLORS.grey,
    tabBarStyle: {
      backgroundColor: "#C1B7F9",
      borderTopWidth: 0,
      position: "absolute",
      elevation: 100,
      height: height * 0.07,
      width: width * 1,
      borderRadius: 20,
      bottom: height * 0.01,
      alignItems:"center",
      justifyContent:"center",
    }
  }}
>
  <Tabs.Screen
    name="index"
    options={{
      tabBarIcon: ({ color, size, focused }) => (
        <TabIcon name="home" label="Home" color={color} size={size} focused={focused} />
      ),
    }}
  />
  <Tabs.Screen
    name="products"
    options={{
       tabBarIcon: ({ color, size, focused }) => (
        <TabIcon name="cart-outline" label="Products" color={color} size={size} focused={focused} />
      ),
    }}
  />
  <Tabs.Screen
    name="scanner"
    options={{
 tabBarIcon: ({ color, size, focused }) => (
        <TabIcon name="scan-outline" label="Scanner" color={color} size={size} focused={focused} />
      ),
    }}
  />
  <Tabs.Screen
    name="account"
    options={{
      tabBarIcon: ({ color, size, focused }) => (
        <TabIcon name="person-outline" label="Account" color={color} size={size} focused={focused} />
      ),
    }}
  />
</Tabs>

  )
}

export default TabLayout