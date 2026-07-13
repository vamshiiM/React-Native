import { View, Text } from 'react-native'
import React from 'react'

const scanner = () => {
  return (
    <View  style={{
         flex:1,
         alignItems:'center',
         justifyContent:'center'
       }}>
         <Text style={
           {
             fontSize:100
           }
         }>Scanner</Text>
       </View>
  )
}

export default scanner