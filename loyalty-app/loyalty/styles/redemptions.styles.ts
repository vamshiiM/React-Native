import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 50,
    backgroundColor:"#EAE7FD",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
   header: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 10,
      borderBottomWidth: 1,
      marginVertical:10,
      borderColor: "#ddd",
    },
     headerFont: {
      fontSize: 22,
      fontWeight: "bold",
      marginLeft: 12,
      color: "#333",
    },
  card: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    // elevation: 3, // for Android shadow
    shadowColor: "#000", // for iOS shadow
    // shadowOpacity: 0.1,
    // shadowRadius: 6,
    borderWidth:1,
    backgroundColor:"white"
  },
  orderTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
  },
  itemsHeader: {
    marginTop: 10,
    fontWeight: "600",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontWeight: "500",
    fontSize: 16,
  },
  loading: {
    marginTop: 50,
    textAlign: "center",
  },
  noData: {
    marginTop: 50,
    textAlign: "center",
    fontSize: 16,
  },
});