import { ErrorModal, ScanResultModal } from "@/components/loader";
import { api } from '@/convex/_generated/api';
import { styles } from '@/styles/scanner.styles';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useMutation } from 'convex/react';
import { BarcodeScanningResult, CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Animated, Easing, Image, Text, TouchableOpacity, View } from 'react-native';


export default function Scanner() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [torchOn, setTorchOn] = useState(false);
const [modalVisible, setModalVisible] = useState(false);
const [scanData, setScanData] = useState<{ qrId: string, points: number } | null>(null);
const [errorModalVisible, setErrorModalVisible] = useState(false);
const [errorMessage, setErrorMessage] = useState('');

  const Router = useRouter();
  // For pulsing animation
  const pulseAnim = useState(new Animated.Value(1))[0];
  const ClaimReward = useMutation(api.scanner.updatePoints)

  // Reset scanned state when screen is focused/unfocused
  useFocusEffect(
    useCallback(() => {
      console.log("starting the scan")
      setScanned(false); // enable scanning when focused
      return () => {
      console.log("closing the scan")
        setScanned(true); // disable scanning when unfocused
      };
    }, [])
  );

  // Automatic reset after scan with delay
  useEffect(() => {
    if (scanned) {
      const timer = setTimeout(() => {
        setScanned(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [scanned]);

  // Pulsing animation for the scanner frame
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.9,
          duration: 500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ])
    ).start();
  }, []);

  // Permission checks
  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.permcontainer}>
        <View style={styles.imgContainer}>
          <Image source={require("@/assets/images/Focus-rafiki.png")} style={styles.img}/>
        </View>
        <Text style={styles.message}>We need your permission to Access the camera</Text>
        <TouchableOpacity onPress={requestPermission}>
          <View style={styles.permit}>
            <Text style={{
              fontSize:19,
            }}>Allow Camera Access</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  // Barcode scanning handler
  const handleBarCodeScanned = async (result: BarcodeScanningResult) => {
    
    // This will convert your barcode data into json string later which we can separate
    const qrData = JSON.parse(result.data);
    const { qrId, points } = qrData;
    try{
      const data = result.data
      if (!scanned) {
        setScanned(true);
         await ClaimReward({
        qrId,
        points: Number(points),
      });
      console.log("data inserted ")
       setScanData({ qrId, points });
      setModalVisible(true);
      console.log(data)
      
    }
  }catch(error){
   console.log("Invalid QR code", error);
  let message = "Something went wrong while scanning.";
  if (error instanceof Error) {
    message = error.message;
  }
  setErrorMessage(message);
  setErrorModalVisible(true)
  }
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing={facing}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        enableTorch={torchOn}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      >
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => Router.back()}>
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setTorchOn((t) => !t)}>
            <Ionicons
              name={torchOn ? "flash" : "flash-off"}
              size={28}
              color="white"
            />
          </TouchableOpacity>
        </View>
        
        <View style={styles.overlay}>
          <Text style={styles.scanMessage}>
            {scanned ? 'Please wait...' : 'Scanning for QR Code...'}
          </Text>
          <Animated.View style={[styles.scannerFrame, { transform: [{ scale: pulseAnim }] }]} />
        </View>
      </CameraView>
      {modalVisible && scanData && (
 <ScanResultModal
  visible={modalVisible}
  data={scanData}
  onClose={() => {
    setModalVisible(false);
    setScanned(false);
  }}
  onGoHome={() => {
    setModalVisible(false);
    Router.push('/(tabs)');
  }}
/>
)}
{true &&(
    <ErrorModal
  visible={errorModalVisible}
  errorMessage={"You've Already scanned the Qrcode OR Qrcode is No Longer active"}
  onClose={() => {
    setErrorModalVisible(false);
    setScanned(false);
  }}
  
  title={"Scan Failed"}
  butt={"Try again"}
/>)}
    </View>
  );
}
