// styles/create.styles.ts
import { COLORS } from "@/constants/theme";
import { Dimensions, StyleSheet } from "react-native";

const { width , height} = Dimensions.get("window");

export const styles = StyleSheet.create({
    container:{
        flex:1,
        // backgroundColor:"#000000"
    },
    header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  logo:{
    height: 50,
    width :80,
  },
  logoutbutt:{
                    flexDirection:"row",
                    backgroundColor:COLORS.white,
                    height:height*0.08,
                    width:width*0.95,
                    alignItems:"center",
                    justifyContent:"space-around",
                    paddingLeft:10,
                    borderRadius:20,
                    margin:10,
            },
   points:{
   left:10,
   flexDirection:"row",
   alignItems:"center",
   justifyContent:"space-around",
   width:width*0.95,
   height:height*0.13,
   backgroundColor:COLORS.primary,
   borderRadius:10,
   marginBottom:20
  },
  profile:{
    width:width*0.9,
    height:height*0.35,
    backgroundColor:COLORS.lightgrey,
    borderRadius: 40,
    alignItems:"center",
    justifyContent:"center",
    left:19,
    // paddingLeft:width*0.01,
    marginBottom:20,
    
  },
  profileImage:{
       backgroundColor:COLORS.grey,
        height:height*0.19,
        width:width*0.4,
        borderRadius:100,
        marginBottom: 20
  },
  imageText:{

  },
  listBody:
  {
          width:width*0.95,
          height:height*0.1,
          // backgroundColor:"#",
          // borderRadius:10,
          marginLeft:10,
          flexDirection:"row",
          justifyContent:"space-around",
          alignItems:"center",
          borderWidth:1,
        },
  drawer:{
    // backgroundColor:"black",
    width:width*0.3,
    height:height*0.2,
    borderWidth:1,
    top:55,
    right:10,
    position:"absolute",
    alignItems: "center", 
    justifyContent: 'center',
    zIndex:2,
    borderRadius:20,
  },
  drawerBar:{
    flex:1,
    borderBottomWidth:1,
    alignItems:"center",
    justifyContent:"center",
    width:"100%",
  }
 
});