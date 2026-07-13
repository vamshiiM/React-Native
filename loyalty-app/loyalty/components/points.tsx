import { COLORS } from '@/constants/theme';
import { styles } from '@/styles/index.styles';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

const Points = ({points}:any) => {
    const Router = useRouter();
  return (
     <TouchableOpacity onPress={()=>{
                console.log(`User points: ${points}`)
                Router.push("/(pages)/points")
              }}>
            <View style={styles.points}>
                <Ionicons name="trophy-outline" size={40} color={COLORS.white} style={{right:15}}/>
              <View>
                  <Text style={{color:COLORS.white,
                                    right:60,
                                    fontSize:16,
                                    marginBottom:2,
                                    fontFamily: "JetBrainsMono-Medium",
                        }}>
                      Your Points:
                    </Text>
                  <Text style={{color:COLORS.white,
                                    right:60,
                                    fontSize:25
                                  }}>{points?.toFixed(2)}
                  </Text>
                </View>
                    <Ionicons name="chevron-forward" size={30} color={COLORS.white}/>
                </View>
              </TouchableOpacity>
  )
}

export default Points