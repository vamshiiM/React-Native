import { ProdCard } from "@/components/ad";
import { COLORS } from '@/constants/theme';
import { styles } from '@/styles/index.styles';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';

const ProductsComponents = ({products}:any) => {
    const Router = useRouter();
  return (
   <View>
        <View style={styles.adHeader}>
          <Text style={{
            fontSize:20
          }}>Products</Text>
          <TouchableOpacity  style={styles.ViewAll} onPress={()=>Router.push("/(tabs)/products")} >
          <Text style={{color:COLORS.primary,fontSize:20}}>View All</Text>
          <Ionicons name="chevron-forward" size={25} color={COLORS.primary}/>
          </TouchableOpacity>
        </View>

        <FlatList
        horizontal
        data={products}
        renderItem={({item})=><ProdCard products={item}/>}
        keyExtractor={(item)=>item._id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{marginBottom:20}}
        />
   </View>
  )
}

export default ProductsComponents