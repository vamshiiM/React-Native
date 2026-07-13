// app/screens/ProductsScreen.tsx
import Loader, { ErrorModal } from "@/components/loader";
import ProductPreview from "@/components/Productspreview";
import { COLORS } from '@/constants/theme';
import { api } from '@/convex/_generated/api';
import { styles } from "@/styles/products.styles";
import { FontAwesome5 } from '@expo/vector-icons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMutation, useQuery } from 'convex/react';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const Products = () => {
  const allProducts = useQuery(api.products.getProducts) || [];
  const currentUser = useQuery(api.users.getUserInfo);
  const points = currentUser?.points;
  const userId = currentUser?._id;
  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [search, setSearch] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const createCart =useMutation(api.cart.Cart)
  const addtoCart = useMutation(api.cart.addToCart)
  const cartId = useQuery(api.cart.getCartID)
  const products = useQuery(
      api.cart.getProductsByCartId,
      cartId ? { cartId } : "skip"
    );

  const router = useRouter();
  if(allProducts === undefined) {return(<Loader/>)}
  
  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
);

  const HandleCart = async({user,product,quantity}:any)=>{
   try{ 
    const cartID = await createCart({
      userId:user
    });
    console.log("cartID:",cartID)

   const addCart = await addtoCart({
    cartId:cartID,
    productId:product._id,
    quantity:quantity,
    points:product.propoints
   })
   console.log(addCart);
  
   }catch(error){
    console.log(error)
    let message = "Something went wrong while redeeming.";
    if (error instanceof Error) {
      message = error.message;
    }

    setErrorMessage(message);
    setErrorModalVisible(true);
   }
  }

  // const HandleBuy = async (product: any) => {
  //   console.log("Buying product:", product.name);
  //   console.log("Product points:", product.propoints);
  //   try {
  //     const result = await buyProduct({
  //       productId: product._id,
  //       points: product.propoints
  //     });
  //     console.log("Redeemed ID:", result);
  //   } catch (error) {
  //      let message = "Something went wrong while redeeming.";
  //   if (error instanceof Error) {
  //     message = error.message;
  //   }

  //   setErrorMessage(message);
  //   setErrorModalVisible(true);
  //   }
  // };

  const openPreview = (product: any) => {
    setSelectedProduct(product);
    setModalVisible(true);
  };

  const closePreview = () => {
    setModalVisible(false);
    setSelectedProduct(null);
  }; 
  return (
    <View style={styles.container}>
      <View style={styles.titleCenter}>
      <Text style={styles.titleText}>Redeem Products
      </Text>
      <TouchableOpacity onPress={()=>router.push("/(pages)/cart")}>
        <View style={{position:"relative"}}>
      <Ionicons name="cart-outline" size={25}/>
        {(products?.items?.length ?? 0) > 0 && (
      <View
        style={{
          position: 'absolute',
          top: -2,
          right: -2,
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: 'red',
        }}
      />
    )}
      </View>
      </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => router.push("/(pages)/points")}>
        <View style={styles.points}>
          <Ionicons name="trophy-outline" size={40} color={COLORS.primary} style={{ right: 15 }} />
          <View>
            <Text style={styles.pointsText}>Your Points:</Text>
            <Text style={styles.pointsNum}>{points?.toFixed(2)}</Text>
          </View>
          <Ionicons name="chevron-forward" size={30} color={COLORS.primary} />
        </View>
      </TouchableOpacity>

<TouchableOpacity style={styles.searchContainer} >
    
          <Ionicons name="search" size={24} color={COLORS.primary} style={styles.searchIcon} />
      <TextInput
        placeholder="Search products..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />
      </TouchableOpacity>

      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        data={filteredProducts}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => openPreview(item)}>
            {item.imageUrl && (
              <View style={styles.imgHolder}>
                <Image source={{ uri: item.imageUrl }} style={styles.image} />
              </View>
            )}
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <View style={{ flex: 1, justifyContent: 'center' }}>
                {item.stock>0?(
                <Text style={styles.desc}>
                  {item.stock} <Ionicons name="cube" />
                </Text>
                ):(
                  <Text style={{
                    color:"red",
                  }}>
                   Out Of stock
                </Text>
                )
                }
                
              </View>
              <Text style={styles.price}>
                <FontAwesome5 name="coins" size={15} color="#FFD700" />{item.propoints.toFixed(2)}
              </Text>
              {item.stock>0 ?(
              <TouchableOpacity style={styles.RedeemButton} onPress={() => HandleCart({
                user:userId,
                product:item,
                quantity:1,
              })}>
                <Text style={styles.RedeemText}>Add to Cart <Ionicons name="cart-outline" size={20}/></Text>
              </TouchableOpacity>
              ):(
                <TouchableOpacity style={styles.RedeemButtonofs} >
                <Text style={styles.RedeemTextofs}>Add to Cart</Text>
                <Ionicons name="cart-outline" size={20}/>
              </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Product Preview Modal */}
              <ProductPreview 
              selectedProduct={selectedProduct}
              closePreview={closePreview}
              modalVisible={modalVisible}
              HandleCart={()=>HandleCart({
                user:userId,
                product:selectedProduct,
                quantity:1,
              })}
              />
        
      {errorModalVisible &&(
        <ErrorModal visible={errorModalVisible}
        errorMessage={"Insufficient Points"}
        onClose={()=>{
          setErrorModalVisible(false)
        }} 
        title={"Redemption failed"}
        butt ={"Browse Products"}
        />
      )
      }
    </View>
  );
};


export default Products;