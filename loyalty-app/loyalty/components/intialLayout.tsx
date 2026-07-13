import { useAuth } from '@clerk/clerk-expo';
import { Stack, useRouter, useSegments } from 'expo-router';
import React, { useEffect } from 'react';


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
    else if(isSignedIn && inAuthscreen){ router.replace("/(tabs)")
         console.log("user already logged in")
    };
     },[isLoaded,isSignedIn,segments]);

    if (!isLoaded) return null;
 
    return <Stack screenOptions={{headerShown:false}}/>;

}