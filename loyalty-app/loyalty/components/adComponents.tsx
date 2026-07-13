import { Ad } from "@/components/ad";
import { Promos } from '@/constants/mock-data';
import { COLORS } from '@/constants/theme';
import { styles } from '@/styles/index.styles';
import { Ionicons } from '@expo/vector-icons';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';


const AdComponents = () => {
  return (
    <View>
    <View style={styles.adHeader}>
          <Text style={{
            fontSize:20,
            fontFamily: "JetBrainsMono-Medium",

          }}>Promo & Ad</Text>
          <TouchableOpacity style={styles.ViewAll} >
          <Text style={{color:COLORS.primary,fontSize:20}}>View All</Text>
          <Ionicons name="chevron-forward" size={25} color={COLORS.primary}/>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal
       showsHorizontalScrollIndicator={false}>
           {
             Promos.map((ad)=>(
               <Ad key={ad.id} ad={ad} />
              ))
            }
        </ScrollView>
        </View>
  )
}

export default AdComponents