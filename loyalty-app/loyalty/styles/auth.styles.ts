// styles/auth.styles.ts
import { COLORS } from "@/constants/theme";
import { Dimensions, Platform, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");


export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === "android" ? 25 : 0, // avoid status bar overlap
  },
  points:{
   flex:1,
   backgroundColor:"grey",
   top:20,
   width:"100%",
   height:50,
   borderRadius:20,
   padding:10
  },
  brandSection: {
    alignItems: "center",
    marginTop: height * 0.12,
  },
  logoContainer: {
    width: "100%",
    height: 100,
    backgroundColor:"#ffffff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  logo:{
    height: height * 0.1,
  },
  appName: {
    fontSize: 42,
    fontWeight: "700",
    fontFamily: Platform.select({
      ios: "JetBrainsMono-Medium",
      android: "JetBrainsMono-Medium", // ensure it's linked correctly
    }),
    color: COLORS.primary,
    letterSpacing: 0.5,
    marginBottom: 8,
    textAlign: "center",
  },
  tagline: {
    fontSize: 16,
    color: COLORS.grey,
    letterSpacing: 1,
    textTransform: "lowercase",
    textAlign: "center",
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  illustration: {
    width: width * 0.75,
    height: width * 0.75,
    maxHeight: 280,
    resizeMode: "contain",
  },
  loginSection: {
    width: "100%",
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: "center",
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    marginBottom: 20,
    width: "100%",
    maxWidth: 300,
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    // Elevation for Android
    elevation: 5,
  },
  googleIconContainer: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: Platform.OS === "ios" ? "600" : "bold", // closer matching
    color: COLORS.surface,
  },
  termsText: {
    textAlign: "center",
    fontSize: 12,
    color: COLORS.grey,
    maxWidth: 280,
    paddingHorizontal: 10,
  },
  google_logo:{
   height:30,
   width:30,
   left:-20
  }
});
