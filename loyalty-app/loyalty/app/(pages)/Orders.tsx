import Header from "@/components/header";
import Loader from "@/components/loader";
import NoHistory from "@/components/noHistory";
import OrderComponent from "@/components/orderComponent";
import { api } from "@/convex/_generated/api";
import { styles } from "@/styles/orders.styles";
import { useMutation, useQuery } from "convex/react";
import { ScrollView, View } from "react-native";

export default function MyPendingOrdersScreen() {
  const pendingOrders = useQuery(api.cart.getPendingOrdersWithCartItems);
  const orderInfo = useMutation(api.cart.insertIntoRedemption);
  

  if (pendingOrders === undefined) {
    return <Loader/>;
  }

  if (pendingOrders.length === 0) {
    return <NoHistory text={"NO ORDERS FOUND"} title={"Orders History"}/>;
  }
  
   const HandleInsertion=async(orderId:any)=>{
     const order = await orderInfo({orderId});
     console.log(order);
     console.log("submitted successfully");

  }

  return (
    <View style={styles.container}>
    <Header text ={"My Orders"}/>
    <ScrollView style={{ paddingHorizontal: 16 }}>
      <OrderComponent pendingOrders={pendingOrders} HandleInsertion={HandleInsertion}/>
        
    </ScrollView>
    </View>
  );
}
