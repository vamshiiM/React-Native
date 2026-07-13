import { styles } from "@/styles/orders.styles";
import { Image, Text, TouchableOpacity, View } from "react-native";

const OrderComponent =({pendingOrders,HandleInsertion}:any)=>{
    return(
        <View>
            {pendingOrders.map(({ order, cart, cartItems }:any) => (
       <View
          key={order._id}
          style={styles.ordercontainer}
        >
          <View style={styles.orderText}>
          <View>
          <Text style={{fontSize: 16, fontWeight: "bold",marginBottom:3}}>Order Total: {order.pointsSpent.toFixed(2)}</Text>
          <Text >
             {new Date(cart.createdAt).toLocaleString()}
          </Text>
          </View>
          <View style={styles.status}>
          <Text>{order.status}</Text>
          </View>
            </View>
        
          <View style={{ marginTop: 10 }}>
            {cartItems.map((item:any) => (
              <View
                key={item._id}
                style={styles.contents}
              >
                 {item.product?.imageUrl && (
                  <Image
                    source={{ uri: item.product.imageUrl }}
                    style={{ width: 70, height: 70, borderRadius: 6 ,margin:2}}
                    resizeMode="cover"
                  />
                )}
                <View style={styles.contentText}>
                <Text style={{ fontWeight: "600" }}>
                  {item.product?.name || "Unnamed Product"}
                </Text>
                <Text> {item.quantity}
                x ₹ {item.points}</Text>
                <Text>Total Points: {item.quantity * item.points}</Text>
                </View>
              </View>
            ))}
          </View>

      <TouchableOpacity onPress={()=>HandleInsertion(order._id)}>
        <Text>insert into redemptions</Text>
      </TouchableOpacity>
        </View>
      ))}
        </View>
     )
}
export default OrderComponent