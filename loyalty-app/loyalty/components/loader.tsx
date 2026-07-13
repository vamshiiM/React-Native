import { COLORS } from '@/constants/theme';
import { styles } from '@/styles/scanner.styles';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ActivityIndicator, Modal, Text, TouchableOpacity, View } from 'react-native';




export default function Loader() {
  return (
    <View style={
        {
            flex:1,
            justifyContent:"center",
            alignItems:"center",
            backgroundColor: COLORS.primary
        }
    }>
     <ActivityIndicator size={100} color={COLORS.white}/>
    </View>
  )
}



export function ScanResultModal({ visible, data, onClose, onGoHome }:any) {
  if (!data) return null;

  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Ionicons name="checkmark-circle-outline" size={80} color={COLORS.white} />
          <View style={styles.qrContents}>
            <Text style={styles.modalTitle}>Scan Successful!</Text>
            <Text style={styles.modalText}>QR ID: {data.qrId}</Text>
            <Text style={styles.modalText}>Points Earned: {data.points}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '95%', marginTop: 10 }}>
              <TouchableOpacity style={styles.modalButton} onPress={onClose}>
                <Text style={styles.modalButtonText}>Scan Another</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, { backgroundColor: 'gray' }]} onPress={onGoHome}>
                <Text style={styles.modalButtonText}>Go to Home</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}


type ErrorModalProps = {
  visible: boolean;
  errorMessage: string;
  onClose: () => void;
  title:string;
  butt:string;
};

export function ErrorModal({ visible, errorMessage, onClose,title ,butt}: ErrorModalProps) {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>

        <View style={[styles.modalContent, { backgroundColor: COLORS.error || '#ff4d4f' }]}>
          <Ionicons name="alert-circle-outline" size={80} color="white" />
          <Text style={[styles.modalTitle, { color: 'white' }]}>{title}</Text>
          <Text style={[styles.modalText, { color: 'white' }]}>{errorMessage}</Text>

          <View style={{
            flexDirection:"row",
            // borderWidth:2,
            width:"98%",
            marginTop:20,
            alignItems:"center",
            justifyContent:"space-around"
          }}>

          <TouchableOpacity
            style={[styles.modalButton, { backgroundColor: 'white' }]}
            onPress={onClose}
          >
            <Text style={[styles.modalButtonText, { color: '#ff4d4f' }]}>{butt}</Text>
          </TouchableOpacity>          
            </View>
        </View>
      </View>
    </Modal>
  );
}
