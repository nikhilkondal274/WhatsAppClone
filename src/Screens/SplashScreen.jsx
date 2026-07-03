import { View, Text, Image } from 'react-native' 
import React, { useEffect } from 'react'
import MainLogo from '../assets/MainLogo.svg'


const SplashScreen = ({ navigation }) => {

  useEffect(()=>{
    setTimeout(()=>{
      navigation.replace('FirstScreen');
    }, 1000);
  })
  
  return (
    <View style={Styles.container}>
  <Image
    source={require('../assets/Background.png')}
    style={Styles.firstImage}
  />

  <View style={Styles.mainIcon}>
    <MainLogo width={124} height={124} />
    
  </View>
</View>
  )
}

export default SplashScreen;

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


};