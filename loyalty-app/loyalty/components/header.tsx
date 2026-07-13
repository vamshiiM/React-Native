import { styles } from "@/styles/orders.styles";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';


const Header = ({text}:any) => {
    const router = useRouter();
  return (
    <View style={styles.header}>
         <TouchableOpacity onPress={
          ()=>router.back()
         }>
              <Ionicons name="chevron-back-outline" size={30} />
            </TouchableOpacity>
            <Text style={styles.headerFont}>{text}</Text>
      </View>
  )
}

export default Header