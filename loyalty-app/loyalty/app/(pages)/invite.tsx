import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


const { width , height} = Dimensions.get("window");

const Invite = () => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header}onPress={()=>router.back()}>
      <Ionicons name="chevron-back-outline" size={30}/>
      </TouchableOpacity>
      <View style={styles.textAbove}>
        <Text style={{
        fontFamily: "JetBrainsMono-Medium",

        }}>To Invite Your friends </Text>
      </View>
      <View style={styles.qrContainer}>
        <Image source={require('@/assets/images/frame.png')}
        style={styles.qr}/>
      </View>
      <View style={styles.textBelow}>
        <Text style={{
  fontFamily: "JetBrainsMono-Medium",
        }}>Scan the Qrcode Above</Text>
      </View>
    </View>
  )
}

export default Invite


export const styles = StyleSheet.create({
  container:{
     flex:1,
     backgroundColor:"#EAE7FD",
     alignItems:"center",
     justifyContent:"center"
  },
  header:{
    top:4,
    // marginBottom:height*0.4
    position:"absolute",
    left:3
  },
  qrContainer:{
    //  borderWidth:1,
    marginBottom:20
  },
  qr:{
    borderRadius:40, 
  },
  textAbove:{
  marginBottom:20,
  },
  textBelow:{
  marginTop:20,
  }
 
});