import { COLORS } from "@/constants/theme";
import { Dimensions, StyleSheet } from "react-native";

const {width ,height} = Dimensions.get("window")

export const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor: "#EAE7FD",
  },
  ordercontainer:{
              marginBottom: 24,
              padding: 12,
              borderRadius: 12,
              backgroundColor: "#f2f2f2",
              // borderWidth:2,
              elevation:10,
              borderBottomWidth:1,
              borderColor:COLORS.lightgrey
            },


  header: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 10,
      borderBottomWidth: 1,
      // marginVertical:10,
      borderColor: "#ddd",
    },
  
    headerFont: {
      fontSize: 22,
      fontWeight: "bold",
      // marginLeft: 12,
      color: "#333",
    },
  
    cartReciept: {
      paddingVertical: 12,
      paddingHorizontal: 10,
      backgroundColor: "#f9f9f9",
      borderRadius: 12,
      marginVertical: 10,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 5,
      elevation: 1,
    },
  
    RecieptHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    bigcontainer:{
      flexDirection:"row",
      borderWidth:1,
      alignItems:"center",
      padding:5
    },
    contents:{ 
      flexDirection:"row",
      marginVertical: 8,
      padding: 10,
      backgroundColor: "#fff",
      borderRadius: 8,
    },
    contentText:{
      // alignItems:"center",
      justifyContent:"center",
      marginLeft:10
    },
    orderText:{
      flexDirection:"row",
      justifyContent:"space-between"
    },
    status:{
      borderWidth:1,
      // paddingVertical:1,
      paddingHorizontal:3,
      justifyContent:"center",
      alignItems:"center",
      borderRadius:10

    }
 

});