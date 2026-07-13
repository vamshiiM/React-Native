import Loader, { ErrorModal } from '@/components/loader';
import NoHistory from '@/components/noHistory';
import { api } from '@/convex/_generated/api';
import { styles } from "@/styles/cart.styles";
import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery } from 'convex/react';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
// import { NoHistory } from './Orders';



const Cart = () => {
  const Router = useRouter();
  const cartId = useQuery(api.cart.getCartID)
  const products = useQuery(
    api.cart.getProductsByCartId,
    cartId ? { cartId } : "skip"
  );

  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const deleteItem = useMutation(api.cart.deleteCartItem);
  const clearCart = useMutation(api.cart.clearCart);
  const incrementQuantity = useMutation(api.cart.incrementCartItemQuantity);
  const decrementCartItemQuantity = useMutation(api.cart.decrementCartItemQuantity);
  const checkoutCart = useMutation(api.cart.checkoutCart)
  const data = products?.items.filter(item => item.product !== null)
  const submitCart = (cartId:any)=>{
    if(!cartId) return;
    checkoutCart({cartId})
    Router.push("/Orders")
  }

const handleAddOne = async(productId:any) => {
  if (cartId) {
    try{
     await incrementQuantity({ cartId, productId });
    }catch(error){
      let message = "Something went wrong while redeeming.";
    if (error instanceof Error) {
      message = error.message;
    }

    setErrorMessage(message);
    setErrorModalVisible(true);
    }
  }
    
};

const handleRemoveOne = (productId:any)=>{
  if(!cartId) return;
  decrementCartItemQuantity({ cartId, productId });
} 
  if(cartId === undefined)return<Loader/>

  if (!cartId || cartId.length===0) {
    
    return <NoHistory text={"Empty Cart"} title={"My Cart"}/>;
    
  }
  
  return (
  <View style={styles.container}>
      <FlatList
       showsVerticalScrollIndicator={false}
       data={data}
       keyExtractor={(item) => item.product!._id}
       renderItem={({item})=>(
         <View style={styles.productContainer}>
          <View style={styles.imgContainer}>
            <Image source={{uri: item.product?.imageUrl}}
              style={styles.img}
              />
          </View>
          <View style={styles.productsTextContainer}>
            <Text style={styles.productsText}>{item.product?.name}</Text>
            <Text style={styles.productsText}>Itempoints:{item.product?.propoints}</Text>
            <Text style={styles.productsText}>quantity:{item.quantity}</Text>
          </View>
          <View style={styles.addRemoveContainer}>
            <TouchableOpacity onPress={()=>handleAddOne(item.product?._id)}>
              <Ionicons  name="add-outline" size={23}/>
            </TouchableOpacity>
            <Text>{item.quantity}</Text>
            <TouchableOpacity onPress={()=>handleRemoveOne(item.product?._id)}>
              <Ionicons  name="remove-outline" size={23}/>
            </TouchableOpacity>
          </View >
          <View>
            <TouchableOpacity onPress={() => {
    if (item.product?._id) {
      deleteItem({
        cartId,
        productId: item.product._id,
      });
    }
  }}>
            <Ionicons name="trash-outline" size={20}/>
            </TouchableOpacity>
          </View>
        
       </View>
       )}
       ListHeaderComponent={
        <View>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => Router.back()}>
              <Ionicons name="chevron-back-outline" size={30} />
            </TouchableOpacity>
            <Text style={styles.headerFont}>My Cart</Text>
          </View>
          <View style={styles.cartReciept}>
            <View style={styles.RecieptHeader}>
              <Text>My Cart Items</Text>
              <TouchableOpacity onPress={()=>clearCart({cartId})}>
              <Ionicons name="trash-outline" size={30} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      }
       />

       {errorModalVisible &&(
               <ErrorModal visible={errorModalVisible}
               errorMessage={"You have Insufficient Points or else cannot exceed stock"}
               onClose={()=>{
                 setErrorModalVisible(false)
               }} 
               title={"Updation failed"}
               butt ={"Ok"}
               />
             )
        }
       <View style={styles.buttonContainer}>
          <View style={styles.Cartinfo}>
            <Text style={{
              fontSize:20
            }}>Subtotal: {products?.cart.totalPoints.toFixed(2)}</Text>
          </View>
          <View style={styles.redeemButtonContainer}>
          <TouchableOpacity style={styles.redeemButton} onPress={()=>submitCart(cartId)}>
            <Text style={{ color: "white", fontWeight: "bold" }}>Redeem Now</Text>
          </TouchableOpacity>
          </View>
        </View>
  </View>
      )
    
}

export default Cart;

