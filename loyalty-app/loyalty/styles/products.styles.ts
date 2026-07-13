import { COLORS } from "@/constants/theme";
import { Dimensions, StyleSheet } from "react-native";

const {width ,height} = Dimensions.get("window")

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    // backgroundColor: "#000000",
  },
  titleCenter: {
     flexDirection:"row",
     alignItems:"center",
     justifyContent:"flex-end"
  },
  titleText:{
      fontSize:25,
      marginRight:40
  },
  points:{
   left:3,
   flexDirection:"row",
   alignItems:"center",
   justifyContent:"space-around",
   width:width*0.9,
   height:height*0.1,
   backgroundColor: "#EAE7FD",
   borderRadius:20,
   marginBottom:20,
   borderWidth:2,
   borderColor:COLORS.primary
  },
  pointsText:{
    color:COLORS.primary,
    right:60,
    fontSize:12,
    marginBottom:1
  },
  pointsNum:{
    color:COLORS.primary,
    right:60,
    fontSize:25
  },
  // searchInput: {
  //   borderColor: '#ccc',
  //   borderWidth: 1,
  //   borderRadius: 12,
  //   paddingHorizontal: 14,
  //   paddingVertical: 8,
  //   marginBottom: 16,
  //   width:width*0.9,
  //   height:height*0.06,
  //   backgroundColor:COLORS.lightgrey
  // },
  card: {
    flexDirection: 'row',
    backgroundColor: '#EAE7FD',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    elevation: 6,
  },
  image: {
    width: "100%",
    height: "100%",
    // borderRadius:20,
    // backgroundColor:COLORS.lightgrey
  },
  imgHolder:{
  //  backgroundColor:COLOR,
   width:width*0.35,
   height:"100%",
   flexDirection:"row",
   alignItems:"center",
   justifyContent:"center"
  },
  info: {
    flex: 1,
    padding: 12,
    
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  desc: {
    color: '#555',
    marginVertical: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  RedeemButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom:10
  },
  RedeemButtonofs: {
    backgroundColor: COLORS.lightgrey,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom:10
  },
  RedeemText: {
    color: 'white',
    fontWeight: '600',
    padding:3
  },
  RedeemTextofs: {
    fontWeight: '600',
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    width: '100%',
    height: '100%',
    flex:1
  },
  preimage: {
    width: '100%',
    height: height*0.4,
    borderRadius: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  prepoints: {
    fontSize: 18,
    color: 'green',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    marginBottom: 20,
    color:COLORS.grey,
  },
  stock: {
    fontSize: 14,
    color: 'gray',
    marginBottom: 15,
  },
  closeButton: {
    marginBottom: 10,
    borderWidth:2,
    borderRadius:7,
    marginLeft:width*0.71
  },
  closeText: {
    color: 'red',
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightgrey,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: height*0.06,
    width:width*0.9,
    left:2,
    marginBottom:10
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
   flex:1,
   fontSize:16
  },
  status:{
    alignSelf:"center",
    padding:10,
    marginRight:10,
    backgroundColor:"#C1B7F9",
    fontSize: 10,
    // borderWidth:2,
    borderRadius:10
  },
  approvedStatus:{
   color:"lightblue",
   backgroundColor:"blue"
  },
  cancelledStatus:{
   color:"#FF999C",
   backgroundColor:"red"
  },
  ofdstatus:{
    backgroundColor:"yellow",
    color:"black"
  },
  completestatus:{
   color:"lightgreen",
   backgroundColor:"green"
  },
   
});
