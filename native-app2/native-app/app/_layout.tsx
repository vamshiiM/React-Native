// important file
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import InitialLayout from "@/components/intialLayout";
import ClerkAndConvexProvider from "@/providers/clerkandconvexprovider";


export default function RootLayout() {
  return( 
  <ClerkAndConvexProvider>
  <SafeAreaProvider>
    <SafeAreaView style={{ flex: 1 ,backgroundColor:"#fff"}}>
  <InitialLayout/>
  </SafeAreaView>
  </SafeAreaProvider>
  </ClerkAndConvexProvider>
    
     
)


}
