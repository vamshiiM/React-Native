import { View, Text } from 'react-native'
import React from 'react'
import { useAuth } from '@clerk/clerk-expo'
import { useSegments , useRouter ,Stack} from 'expo-router';
import { useEffect } from 'react';


// this is the logic for checking if the user is signed in or not if he is then it will keep in home screen even our index says redirecting  to auth

export default function InitialLayout() 
{
  const {isLoaded,isSignedIn}=useAuth();

  const segments= useSegments();
  const router = useRouter();


  useEffect(()=>{
    if(!isLoaded)return
    
    const inAuthscreen = segments[0] === "(auth)"
 
    if(!isSignedIn && !inAuthscreen) router.replace("/(auth)/login");
    else if(isSignedIn && inAuthscreen) router.replace("/(tabs)");
     },[isLoaded,isSignedIn,segments]);

    if (!isLoaded) return null;
 
    return <Stack screenOptions={{headerShown:false}}/>;

}