import PointsInfo from "@/components/points"
import { COLORS } from "@/constants/theme"
import { api } from '@/convex/_generated/api'
import { styles } from "@/styles/account.styles"
import { useAuth } from "@clerk/clerk-expo"
import { Ionicons } from "@expo/vector-icons"
import { useQuery } from "convex/react"
import { useRouter } from "expo-router"
import React, { useState } from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'


const Account = () => {
  const Router = useRouter();
  const {signOut} = useAuth();
  const userInfo = useQuery(api.users.getUserInfo);

  const Lists = ({text}:any)=>{
    return(
        <View style={styles.listBody}>
          <Text style={{fontSize:16}}>{text}</Text>
          <Ionicons name="chevron-forward-outline" size={30} style={{
            left:10
          }}/>
        </View>
    )
  }

  const [opensettings,setopensettings] = useState(true);
  
  const HandleSettings=()=>{
    setopensettings(!opensettings)
  }
     const points = userInfo?.points
     const userImage = userInfo?.profile_pic
     const userName = userInfo?.fullname
  return (
    <View style={styles.container}>
      <View style={styles.header}> 
              <TouchableOpacity onPress={()=>{
                Router.push("/(tabs)")
              }
              }>
              <Image
                        source={require('@/assets/images/Logo.png')}
                        style={styles.logo}
                        resizeMode="contain" 
                      />
                      </TouchableOpacity>
                <TouchableOpacity onPress={HandleSettings}>
                  <View>
                  <Ionicons name="settings-outline" size={24}/>
                  </View>
                </TouchableOpacity>
            </View>
             {opensettings &&(
                    <Settings/>
                  )}
            <ScrollView
            showsVerticalScrollIndicator={false}
       contentContainerStyle={{paddingBottom:100}}
            >

            <View>
              {/* profile section */}
              <TouchableOpacity style={styles.profile}>
                 <Image  source={{uri:userImage}}
                 style={styles.profileImage}/>
                <Text style={styles.imageText}>{userName}</Text>
              </TouchableOpacity>

            <View>
              <PointsInfo points={points}/>
            </View>

              <TouchableOpacity onPress={()=>{
                 Router.push(`/(pages)/Orders`)
              }}>
                  <Lists text="My Orders"/>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>{
                   Router.push("/(pages)/redemptionsHist")
               }}>
                  <Lists text="Redemptions History"/>
              </TouchableOpacity>
                  <Lists text="Notifications"/>
                  <Lists text="Terms and Conditions" />
            </View>
            <TouchableOpacity onPress={()=>signOut()} >
                  <View style={styles.logoutbutt}>
                  <Text style={{color:COLORS.primary,
                    fontSize:25
                  }}>Log Out </Text>
                  </View>
                </TouchableOpacity>
            </ScrollView>
    </View>
  )
}

export default Account

export const Settings =()=>{
  return(
    <View style={styles.drawer}>
        <TouchableOpacity style={styles.drawerBar} onPress={()=>console.log("hiii")}>
          <Text>
       dark Mode
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.drawerBar}
        onPress={()=>console.log("hiii1")}>
          <Text>
       Languages
          </Text>
        </TouchableOpacity>
    </View>
  
  )
}