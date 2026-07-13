import { View, Text } from 'react-native'
import React from 'react'
import {Tabs} from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons';

const TabLayout = () => {
  return (
     <Tabs screenOptions={{
        tabBarShowLabel:false,
        headerShown:false
     }}>
        <Tabs.Screen 
        name="index" 
        options={{
                tabBarIcon:({size,color})=>{
                    return <Ionicons name="home-outline" size={size}
                    color={color} />
                }
            

        }}

        
        />
        <Tabs.Screen name="history"
        options={{
                tabBarIcon:({size,color})=>{
                    return <Ionicons name="time-outline" size={size}
                    color={color} />
                }
            

        }}/>
        <Tabs.Screen name="scanner"
        options={{
                tabBarIcon:({size,color})=>{
                    return <Ionicons name="scan-outline" size={size}
                    color={color} />
                }
            

        }}/>
     </Tabs> 
  )
}

export default TabLayout