import { View, Text } from 'react-native'
import React from 'react'

const index = () => {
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
          }>Home</Text>
        </View>
  )
}

export default index