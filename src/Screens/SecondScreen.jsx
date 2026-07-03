import { View, Text, Image } from 'react-native' 
import React, { useEffect } from 'react'
import MainLogo from '../assets/MainLogo.svg'
import LoadingScreen from '../components/LoadingScreen'


const SecondScreen = ({navigation}) => {
  
    useEffect(()=>{
        setTimeout(()=>{
            navigation.replace('WelcomeScreen')
        }, 1000);
    })

  
  return (
    <View style={Styles.container}>
  <Image
    source={require('../assets/Background.png')}
    style={Styles.firstImage}
  />

  <View style={Styles.mainIcon}>
    <MainLogo width={52} height={52} />
    <Text style={Styles.whatsappText}>WhatsApp</Text>
  </View>

  <View style={Styles.fbText} >
    
    <LoadingScreen/>
  </View>
</View>
  )
}

export default SecondScreen;

const Styles = {
  container: {
    flex: 1,
  },

  firstImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },

  mainIcon: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  fbText:{
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom:80,
  },

  whatsappText: {
    fontSize: 34,
    fontWeight: '700',
    color: '#373737',
    marginTop: 4,
  },
};