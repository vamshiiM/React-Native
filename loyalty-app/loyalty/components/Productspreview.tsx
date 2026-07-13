import { styles } from "@/styles/products.styles";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { Image, Modal, ScrollView, Text, TouchableOpacity, View } from "react-native";



export default function ProductPreview({selectedProduct,modalVisible ,closePreview, HandleCart
}:any) {
  return(
     <Modal visible={modalVisible} 
           animationType="slide" 
           transparent={true}>
             <View style={styles.overlay}>
               <View style={styles.modal}>
                 <TouchableOpacity onPress={closePreview} style={styles.closeButton}>
                       <Ionicons name="close-outline" size={30}/>
                 </TouchableOpacity>
                 
    {selectedProduct && (
    <ScrollView 
            showsVerticalScrollIndicator={false}
            >
                 <Image source={{ uri: selectedProduct.imageUrl }} style={styles.preimage} />
                 <Text style={styles.title}>{selectedProduct.name}</Text>
                 <Text style={styles.prepoints}>
                   <FontAwesome5 name="coins" size={16} color="#FFD700" /> {selectedProduct.propoints} points
                 </Text>
 
               {selectedProduct.stock > 0 ? (
                 <Text style={[styles.stock, { color: 'green' }]}>In Stock: {selectedProduct.stock}</Text>
     ) : (
       <Text style={[styles.stock, { color: 'red', fontWeight: 'bold' }]}>Out of Stock</Text>
     )}
     <Text style={styles.description}>
       Description: {selectedProduct.description || 'No description available.'}</Text>

       {selectedProduct.stock >0?(
        <>
        <View style={{flexDirection:"row"}}>
        </View>
               <TouchableOpacity style={styles.RedeemButton} onPress={HandleCart}>
                         <Text style={styles.RedeemText} > Redeem Now</Text>
                       </TouchableOpacity>
          </>
                     ):(
                       <TouchableOpacity style={styles.RedeemButtonofs}>
                         <Text style={styles.RedeemTextofs}>Redeem Now</Text>
                       </TouchableOpacity>
                     )}
      
                     {selectedProduct.stock >0?(
                       <TouchableOpacity style={styles.RedeemButton} onPress={HandleCart}>
                         <Text style={styles.RedeemText}>Add to Cart</Text>
                       </TouchableOpacity>
                     ):(
                       <TouchableOpacity style={styles.RedeemButtonofs}>
                         <Text style={styles.RedeemTextofs}>Add to Cart</Text>
                       </TouchableOpacity>
                     )}
          </ScrollView> 
          
        )}
        </View>
        </View>
        </Modal>
        
      )
    

}

