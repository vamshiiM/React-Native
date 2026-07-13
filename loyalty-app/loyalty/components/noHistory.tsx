import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles/noHistory.styles';


const NoHistory = ({text,title}:any) => {
    const  Router = useRouter()
  return (
    <View style={styles.container}>
        <View style={styles.header}>
                    <TouchableOpacity onPress={() => Router.back()}>
                      <Ionicons name="chevron-back-outline" size={30} />
                    </TouchableOpacity>
                    <Text style={styles.headerFont}>{title}</Text>
        </View>
       <View style={styles.body}>
        <FontAwesome5 name="frown" size={40}/>
          <Text>{text}</Text>
          <TouchableOpacity onPress={()=>{Router.push("/(tabs)/products")}}
          style={styles.buyButton}
            >
            <Text>Buy Products</Text>
          </TouchableOpacity>
       </View>
    </View>
  )
}

export default NoHistory