import Header from "@/components/header";
import Loader from "@/components/loader";
import { api } from "@/convex/_generated/api";
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { useQuery } from 'convex/react';
import { useRouter } from "expo-router";
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ScanHistory = () => {
  const history = useQuery(api.scans.getUserScanHistory);
  const Router = useRouter()

  if (!history) return <Loader />;
  if (history.length === 0) {
    return (
      <View style={styles.container1}>
        <View style={{
          marginTop:10,
          flexDirection:"row",
        marginBottom:10
        }}>
          <TouchableOpacity onPress={()=>{
            Router.back()
          }} style={{
            marginRight:5,
            paddingLeft:5
          }}>
            <Ionicons name="chevron-back-outline" size={30}/>
          </TouchableOpacity>
          <Text style={styles.title}> My Points & Qr Scan History </Text>
        </View>
      <View style={styles.center}>
        <Ionicons name="sad-outline" size={40}/>
        <Text style={styles.noData}>You havent scanned any QR codes yet.</Text>
        <TouchableOpacity onPress={()=>
            Router.push("/(tabs)/scanner")
        } style={{
            borderRadius:2,
            padding:10,
            borderWidth:2,
          }}>
        <Text>
        Start Scanning Now..
        </Text>
        </TouchableOpacity>
      </View>
          </View>
    );
  }

  return (
    <View style={styles.container}>
    <Header text={"My Points and Qr Scan History"}/>
      <FlatList
        data={history}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ paddingBottom: 80 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <FontAwesome5 name="qrcode" size={24} color="#6200ee" style={styles.icon} />
            <View style={{ flex: 1 }}>
              <Text style={styles.qrTitle}>{item.qrId || "unknown QR"}</Text>
              <Text style={styles.date}>
                {new Date(item.scannedAt).toLocaleString()}
              </Text>
            </View>
            <Text style={styles.points}>+{item.pointsEarned}</Text>
          </View>
        )}
        />
    </View>
  );
};

export default ScanHistory;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 ,marginLeft:10},
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
  },
  icon: { marginRight: 12 },
  store: { fontSize: 16, fontWeight: '600' },
  qrTitle: { fontSize: 14, color: '#444' },
  date: { fontSize: 12, color: 'gray' },
  points: { fontSize: 18, fontWeight: 'bold', color: 'green' },
  container1:{
    flex:1,
  },
  center: {
    flex:1,
    alignItems:"center",
    justifyContent:"center"
  },
  noData: { fontSize: 16, color: 'gray' ,marginBottom:20},
});
