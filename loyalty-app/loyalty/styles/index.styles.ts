// styles/feed.styles.ts
import { COLORS } from "@/constants/theme";
import { Dimensions, StyleSheet } from "react-native";

const { width,height } = Dimensions.get("window");

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    // borderRadius:20,
  },
  logo:{
    height: 50,
    width :80,
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  points:{
   left:10,
   flexDirection:"row",
   alignItems:"center",
   justifyContent:"space-around",
   width:width*0.95,
   height:height*0.12,
   backgroundColor:COLORS.primary,
   borderRadius:10,
   marginBottom:20,
  },
  board:{
    left:10,
    paddingLeft:10,
  flexDirection:"row",
   width:width*0.95,
   height:height*0.27,
   paddingTop:10,
   backgroundColor:"#EAE7FD",
   borderRadius:30,
  //  opacity:0.1,
   justifyContent:"space-around",
   alignItems:"center",
   marginBottom:20
  },
  boardchildren:{
    justifyContent:"center",
   alignItems:"center",
   marginBottom:15,
  }
  ,
  boardIcons:{
    height:60,
    width:60,
    backgroundColor:"#C1B7F9",
    borderRadius:30,
    justifyContent:"center",
   alignItems:"center",
  //  marginBottom:30
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F1F1',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: height*0.06,
    width:width*0.94,
    left:10,
    // marginBottom:10
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
   flex:1,
   fontSize:16
  },
  part2:{
    flex:1,
  },
  adHeader:{
    flexDirection:"row",
    justifyContent:"space-between",
    padding:10,
    // marginBottom:20
  },
  ViewAll:{
   flexDirection:"row",
  },
  ad:{
    width:width*0.6,
    height:height*0.18,
    backgroundColor:COLORS.grey,
    borderRadius:8,
    marginLeft:10,
    marginRight:10,
    marginBottom:20
  },
  adWrapper: {
    alignItems: "center",
    marginHorizontal: 8,
    width: 72,
  },
  storyAvatar: {
    width: "100%",
    height: "100%",
    borderRadius:8,
    // borderColor: COLORS.background,
  },
  storyUsername: {
    fontSize: 11,
    color: COLORS.white,
    textAlign: "center",
  },
  prodcontainer:{
    width:width*0.4,
    height:height*0.25,
    backgroundColor:"#EAE7FD",
    borderRadius:10,
    marginLeft:10,
    marginRight:10,
    // marginBottom:20,
    borderWidth:2,
    alignItems:"center",
    justifyContent:"center"
  },
  prodImg:{
    alignItems:"center",
    justifyContent:"center",
    width: "88%",
    height: "70%",
    borderWidth:2,
    borderRadius:10
  },
  prodText:{
    // alignItems:"center",
    paddingLeft:20,
    justifyContent:"center",
    width:"100%",
    // borderWidth:2,
    borderRadius:20
  }
});