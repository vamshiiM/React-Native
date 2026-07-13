import { Id } from '@/convex/_generated/dataModel';
import { styles } from "@/styles/index.styles";
import { useRouter } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from "react-native";

type Adv = {
    id:string,
    avatar: string
}

export function Ad({ad}: {ad:Adv}){
    return(
    <TouchableOpacity style={styles.ad}>
        <View>
            <Image source={{uri: ad.avatar}} style={styles.storyAvatar}/>
        </View>
    </TouchableOpacity>
    );
}

type prods = {
    products:{
        _id: Id<"products">,
        imageUrl: string,
        name:string,
        propoints: number,
    }
}

export function ProdCard({products}:prods){
    const router = useRouter()
    return(
        <TouchableOpacity onPress={()=>router.push("/(tabs)/products")}>
        <View style={styles.prodcontainer}>
        <View style={styles.prodImg}>
            <Image source={{uri: products.imageUrl}} style={styles.storyAvatar}/>
        </View>
        <View style={styles.prodText}>
            <Text>{products.name}</Text>
            <Text>points:{products.propoints}</Text>
        </View>
        </View>
        </TouchableOpacity>
    )
}