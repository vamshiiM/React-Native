import InitialLayout from '@/components/intialLayout';
import ClerkAndConvex from '@/providers/ClerkandConvex';
import { useFonts } from "expo-font";
import { SplashScreen } from 'expo-router';
import { useCallback } from 'react';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
 
  const [fontsLoaded] = useFonts({
    "JetBrainsMono-Medium":require("@/assets/fonts/JetBrainsMono-Medium.ttf"),
  })
  
  const onLayoutRootView = useCallback(async()=>{
    if(fontsLoaded) SplashScreen.hideAsync()
  },[fontsLoaded]);

  return(  
       <ClerkAndConvex>
    <SafeAreaProvider>
      <SafeAreaView style={{flex:1, backgroundColor:"white"}} onLayout={onLayoutRootView}>
   <InitialLayout/>
    </SafeAreaView>
    </SafeAreaProvider>
       </ClerkAndConvex>
  
  )
    
}
