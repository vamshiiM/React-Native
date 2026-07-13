import { COLORS } from "@/constants/theme";
import { Dimensions, StyleSheet } from "react-native";


const {width,height} = Dimensions.get("window")
export const styles = StyleSheet.create({

  container: {
    flex: 1,

  },
   permcontainer: {
    flex: 1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:COLORS.primary,
  },
  imgContainer:{
    width:width*0.8,
    height:height*0.4,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
    // borderWidth:2,
    // borderColor:"black",
    backgroundColor:"#C1B7F9",
    borderRadius:20,
    elevation:30,
  },
  img:{
     width: width * 0.75,
    height: width * 0.75,
    maxHeight: 280,
    resizeMode: "contain",
  },
  message: {
    paddingBottom: 10,
    marginTop:20,
    fontSize:16,
    color:COLORS.white
  },
  permit:{
    marginTop:10,
    // padding:10,
    backgroundColor:COLORS.white,
    width:width*0.9,
    height:height*0.09,
    alignItems:"center",
    justifyContent:"center",
    borderRadius:10,
    elevation:10,
  },

  camera: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanMessage: {
    position: 'absolute',
    top: 100,
    fontSize: 18,
    color: 'white',
    backgroundColor: '#00000088',
    padding: 8,
    borderRadius: 6,
  },
  scannerFrame: {
    width: 250,
    height: 250,
    borderColor: 'white',
    borderWidth: 2,
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#000000aa',
    padding: 15,
    borderRadius: 8,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  topBar: {
    position: "absolute",
    top: 40,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    zIndex: 10,
  },
  modalContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(0,0,0,0.5)',
},
modalContent: {
  backgroundColor: COLORS.primary,
  borderRadius: 12,
  padding: 24,
  alignItems: 'center',
  justifyContent:"center",
  width: '90%',
  height:"50%"
},
qrContents:{
  width:"100%",
  height:"70%",
  marginTop:20,
  alignItems:"center",
  paddingVertical:10,
  backgroundColor:COLORS.white,
  borderRadius:20
},
modalTitle: {
  fontSize: 26,
  fontWeight: 'bold',
  marginBottom: 30,
  color:COLORS.primary,

},
modalText: {
  fontSize: 16,
  marginBottom: 10,
  fontWeight:"bold",
  color:COLORS.primary,
  textAlign:"center"
},
modalButton: {
  marginTop: 12,
  backgroundColor: '#6200ee',
  paddingVertical: 14,
    paddingHorizontal: 24,
  borderRadius: 8,
},
modalButtonText: {
  color: 'white',
  fontWeight: 'bold',
}
});
