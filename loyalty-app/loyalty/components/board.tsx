import { styles } from '@/styles/index.styles';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';


 const Icons = ({ name, color,text}:any)=>{
    return(
      
      <View style={styles.boardchildren}>
        <View style={styles.boardIcons}>
        <Ionicons name={name} size={24} color={color}/>
        </View>
        <Text>{text}</Text>
        </View>
    )
  }



const Board = () => {
    const Router = useRouter();
  return (
    <View style={styles.board}>
            <View>
              <TouchableOpacity >
                <Icons name="receipt-outline" color="black" text="Reciept"/>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>Router.push("/(pages)/gifts")} >
           <Icons name="gift-outline" color="black" text="Gifts"/>
              </TouchableOpacity>
            </View>
           <View>
           <TouchableOpacity onPress={()=>{
                console.log("")
              }}>
          <Icons name="document-text-outline" color="black" text="Form"/>
              </TouchableOpacity>
          <TouchableOpacity onPress={()=>Router.push("/(pages)/invite")}>
          <Icons name="person-add-outline" color="black" text="Invite Friends"/>
              </TouchableOpacity>
          </View>
          <View>
            <TouchableOpacity onPress={()=>{
                Router.push("/(tabs)/scanner")
              }}>
          <Icons name="qr-code-outline" color="black" text="Scan Qrcode"/>
              </TouchableOpacity>
          <TouchableOpacity>
          <Icons name="cash-outline" color="black" text="Buy Points"/>
              </TouchableOpacity>
          </View>
          </View>
  )
}

export default Board