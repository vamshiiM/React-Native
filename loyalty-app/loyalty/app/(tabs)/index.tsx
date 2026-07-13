import AdComponents from "@/components/adComponents";
import Board from "@/components/board";
import Loader from "@/components/loader";
import PointsInfo from "@/components/points";
import ProductsComponents from "@/components/productsComponents";
import { COLORS } from '@/constants/theme';
import { api } from '@/convex/_generated/api';
import { styles } from '@/styles/index.styles';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from 'convex/react';
import { useRouter } from 'expo-router';
import { Image, ScrollView, TextInput, TouchableOpacity, View } from 'react-native';

const Home = () => {
   const allPoints = useQuery(api.users.getUserInfo);
   const points = allPoints?.points
   const products = useQuery(api.products.getProducts)
  const Router = useRouter();
  
 

  if (allPoints === undefined ) return <Loader/>

  return (
     <View style={styles.container}>
      <View style={styles.header}> 
        <TouchableOpacity onPress={()=>{
          Router.push("/(tabs)")
          console.log("already on the home page")
        }
        }>
        <Image
                  source={require('@/assets/images/Logo.png')}
                  style={styles.logo}
                  resizeMode="contain" 
                />
                </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={24} />
          </TouchableOpacity>
      </View>
          <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom:100}}
          >

         <PointsInfo points={points}/>
          <Board/>
        
          <TouchableOpacity style={styles.searchContainer} onPress={()=>{
            Router.push("/(tabs)/products")
          }}>
        
              <Ionicons name="search" size={24} color={COLORS.primary} style={styles.searchIcon} />
          <TextInput
                  placeholder="Search products..."
                  style={styles.searchInput}
                  editable={false}
                  />
          </TouchableOpacity>
        
          <View style={styles.part2}>
            <ProductsComponents products={products}/>
            <AdComponents/>
          </View>
          </ScrollView>
    </View>
  )
  
}

export default  Home