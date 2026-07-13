import { Dimensions, StyleSheet } from "react-native";

const {width ,height} = Dimensions.get("window")

export const styles = StyleSheet.create({
  container:{
    flex:1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  headerFont: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 50,
    color: "#333",
  },
  body:{
    flex:1,
    justifyContent:'center',
    alignItems:"center",
  },
  buyButton:{
    backgroundColor:"#EAE7FD",
    borderWidth:1,
    padding:10,
    margin:10
  }

});