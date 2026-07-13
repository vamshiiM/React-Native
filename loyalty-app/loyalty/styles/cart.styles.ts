import { COLORS } from "@/constants/theme";
import { Dimensions, StyleSheet } from "react-native";

const {width ,height} = Dimensions.get("window")

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAE7FD",
    paddingHorizontal: 16,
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
    marginLeft: 12,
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
  productContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 4,
    alignItems: "center",
    justifyContent:"space-around",
    // width:width*0.8
  },

  imgContainer: {
    marginRight: 12,
    // borderWidth:1
  },

  img: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: "#e6e6e6",
  },
  productsTextContainer:{
    // borderWidth:1,
    flexDirection:"column",
    // alignItems:"center",
    justifyContent:"center",
    
  },
  productsText:{
    color:COLORS.grey
  },
  addRemoveContainer:{
    margin:15,
    flexDirection:"column",
    alignItems:"center",
  },

  buttonContainer: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    // backgroundColor: "#fff",
    // borderTopWidth: 1,
    borderColor: "#eee",
  },
  Cartinfo:{
    backgroundColor:"#fff",
  },
  redeemButtonContainer: {
    marginTop: 10,
  },

  redeemButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  redDot: {
    position: 'absolute',
    right: 4,
    top: 4,
    backgroundColor: 'red',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});