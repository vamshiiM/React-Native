import { Redirect } from "expo-router"


export default function Index() {
  // <Redirect href="/(tabs)"/> 
    return (
    <Redirect href="/(auth)/login"/> 
  )
}
