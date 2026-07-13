import React from 'react'
import { Redirect } from 'expo-router';

const Index = () => {
  return (
    <Redirect href="/(auth)/login"/> 
    // <Redirect href="/(tabs)"/> 

  )
}

export default Index