import { COLORS } from "@/constants/theme";
import { api } from "@/convex/_generated/api";
import { styles } from "@/styles/create.styles";
import { useUser } from "@clerk/clerk-expo";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useMutation } from "convex/react";
import * as FileSystem from 'expo-file-system';
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";


export default function CreateScreen() {
  const router = useRouter();
  const { user } = useUser();
  const [caption, setCaption] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);

  const PickImage = async () => {
    console.log("Image selection initiated!");
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: "images",
      allowsEditing: true,
      aspect: [2, 2],
      quality: 0.8,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setSelectedImage(uri);
      console.log(`Selected Image URI: ${uri}`);
    }
  };

  const generateUploadUrl = useMutation(api.posts.generateUploadUrl);
  const createPost = useMutation(api.posts.createPost)

 const handleshare = async()=>{
  if(!selectedImage) return;
   
  try{
    setIsSharing(true);
    const uploadUrl = await generateUploadUrl();

    const uplaodResult = await FileSystem.uploadAsync(uploadUrl,selectedImage,{
      httpMethod:"POST",
      uploadType:FileSystem.FileSystemUploadType.BINARY_CONTENT,
      mimeType: "image/jpeg"
    }

    );

    if(uplaodResult.status !== 200)throw new Error("Upload failed");

    const {storageId} = JSON.parse(uplaodResult.body);
    await createPost({storageId,caption})
  
  console.log("post shared successfully")
  router.push("/(tabs)")
  

  }catch(error){
    console.log("Error sharing the post",error);
  }finally{
    setIsSharing(false);
  }

 }
  if (!selectedImage) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={28} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>New Post</Text>
          <View style={{ width: 28 }} />
        </View>

        <TouchableOpacity style={styles.emptyImageContainer} onPress={PickImage}>
          <Ionicons name="image-outline" size={48} color={COLORS.grey} />
          <Text style={styles.emptyImageText}>Tap to select an Image</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => {
              setSelectedImage(null);
              setCaption("");
            }}
            disabled={isSharing}
          >
            <Ionicons
              name="close-outline"
              size={28}
              color={isSharing ? COLORS.grey : COLORS.white}
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>NEW POST</Text>

          <TouchableOpacity
            style={[
              styles.shareButton,
              isSharing && styles.shareButtonDisabled,
            ]}
            disabled={isSharing || !selectedImage}
            onPress={handleshare}
          >
            {isSharing ? (
              <ActivityIndicator size="large" color={COLORS.primary} />
            ) : (
              <Text style={styles.shareText}>Share</Text>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          keyboardShouldPersistTaps="handled"
          contentOffset={{x:0,y:100}}
        >
          <View
            style={[
              styles.content,
              isSharing && styles.contentDisabled,
            ]}
          >
          <View style={styles.imageSection}>

            <Image
              source={{ uri: selectedImage }}
              style={styles.previewImage}
              contentFit="contain"
              transition={200}
            />

            <TouchableOpacity
              style={
               styles.changeImageButton
              }
              onPress={PickImage}
              disabled={isSharing}
            >
              <Ionicons name="image-outline" size={20} color={COLORS.white} />
              <Text
                style={
                  styles.changeImageText
                }
              >
                Change
              </Text>
            </TouchableOpacity>
            </View>
            {/* INPUT SECTION */}
            <View style={styles.inputSection}>
              <View style={styles.captionContainer}>
                <Image
                source={user?.imageUrl}
                style={styles.userAvatar}
                contentFit="cover"
                transition={200}/>
                <TextInput
                style={styles.captionInput}
                placeholder="write a caption.."
                placeholderTextColor={COLORS.grey}
                multiline
                value={caption}
                onChangeText={setCaption}
                editable={!isSharing}
                />
              </View>
            </View>
            </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
// 192.168.183.155