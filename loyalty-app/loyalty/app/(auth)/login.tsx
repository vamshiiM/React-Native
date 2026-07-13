import { styles } from '@/styles/auth.styles';
import { useAuth, useSSO } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

const Login = () => {
  
  const { startSSOFlow } = useSSO();
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    console.log('Starting Google sign-in...');
   
    try {
      const { createdSessionId, setActive } = await startSSOFlow({
        strategy: 'oauth_google',
      });

      if (setActive && createdSessionId) {
         setActive({ session: createdSessionId });
         router.replace("/(tabs)");
         console.log("user logged in successfully !..");
      }
    } catch (error) {
      console.log("user can not be logged in successfully !..");
      console.log('Oauth Error:', error);

    } 
  };
  

  return (
     <View style={styles.container}>
      <View style={styles.brandSection}>
        <View style={styles.logoContainer}>
      <Image
          source={require('@/assets/images/Logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        </View>
        <Text style={styles.tagline}>dont miss anything</Text>
      </View>

     
      <View style={styles.illustrationContainer}>
        <Image
          source={require('@/assets/images/Login-rafiki.png')}
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>

      <View style={styles.loginSection}>
        <TouchableOpacity
          style={styles.googleButton}
          onPress={()=>{console.log("intiating log in");handleGoogleSignIn()}}
          activeOpacity={0.9}
        >
          <View style={styles.googleIconContainer}>
            <Image
          source={require('@/assets/images/google-logo.png')}
          resizeMode="contain"
          style={styles.google_logo}
        />
          </View>
          <Text style={styles.googleButtonText}>Continue with Google</Text>
        </TouchableOpacity>
        <Text style={styles.termsText}>
          By continuing, you agree to our terms of service and policy.
        </Text>
      </View>
    </View>
  )
}

export default Login