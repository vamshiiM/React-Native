// import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS } from '../../constants/theme';

const Tablayout = () => {
  return (
    <Tabs  
     screenOptions={{
        tabBarShowLabel:false,
        headerShown:false,
        tabBarActiveTintColor:COLORS.primary,
        tabBarInactiveTintColor:COLORS.grey,
        tabBarStyle:{
            backgroundColor:"black",
            borderTopWidth:0,
            position:"absolute",
            elevation:0,
            height:80,
            paddingBottom:10,
        }
    
     }}
    >
        <Tabs.Screen
            name="index"
            options={{
                tabBarIcon:({size,color})=>{
                    return <Ionicons name="home"
                    size={size}
                    color={color} />
                }
            }}
          />
          <Tabs.Screen
            name="notifications"
            options={{
                tabBarIcon:({size,color})=>{
                    return <Ionicons name="heart" size={size}
                    color={color} />
                }
            }}
          />
          <Tabs.Screen
            name="create"
            options={{
                tabBarIcon:({size,color})=>{
                    return <Ionicons name="add-circle"
                    size={size}
                    color={color} />
                }
            }}
          />
          <Tabs.Screen
            name="bookmark"
            options={{
                tabBarIcon:({size,color})=>{
                    return <Ionicons name="bookmarks"
                    size={size}
                    color={color} />
                }
            }}
          />
          <Tabs.Screen
            name="profile"
            options={{
                tabBarIcon:({size,color})=>{
                    return <Ionicons name="person-circle"
                    size={size}
                    color={color} />
                }
            }}
          />
    </Tabs>
  )
}

export default Tablayout