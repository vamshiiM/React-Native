import Loader from "@/components/loader";
import NoHistory from "@/components/noHistory";
import { api } from "@/convex/_generated/api";
import { styles } from "@/styles/redemptions.styles";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

const RedemptionHistoryScreen = () => {
  const redemptionData = useQuery(api.cart.getFullRedemptionDetails);
   const router = useRouter();

  if (redemptionData === undefined) {
    return <Loader/>;
  }

  if (redemptionData.length === 0) {
    return <NoHistory text={"No Redemptions History found"} title={"Redemptions History"}/>;
  }
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
               <TouchableOpacity onPress={
                ()=>router.back()
               }>
                    <Ionicons name="chevron-back-outline" size={30} />
                  </TouchableOpacity>
                  <Text style={styles.headerFont}>Redemption History </Text>
            </View>

      {redemptionData.map(({ redemption, order, cart, cartItems }) => (
        <View key={redemption._id} style={styles.card}>
          <Text style={styles.orderTitle}>Order ID: {order._id}</Text>
          <Text>Status: {redemption.status}</Text>
          <Text>Points Spent: {redemption.pointsSpent}</Text>
          <Text>Redeemed At: {new Date(redemption.redeemedAt).toLocaleString()}</Text>
          

          <Text style={styles.itemsHeader}>Items:</Text>
          {cartItems.map((item) => (
            <View key={item._id} style={styles.item}>
              {item.product?.imageUrl && (
                <Image
                  source={{ uri: item.product.imageUrl }}
                  style={styles.itemImage}
                />
              )}
              <View style={styles.itemDetails}>
                <Text style={styles.itemName}>{item.product?.name}</Text>
                <Text>Quantity: {item.quantity}</Text>
                <Text>Points/item: {item.points}</Text>
              </View>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
};


export default RedemptionHistoryScreen;
