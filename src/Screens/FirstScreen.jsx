import { View, Text, Image } from 'react-native' 
import React, { useEffect } from 'react'
import MainLogo from '../assets/MainLogo.svg'


const FirstScreen = ({navigation}) => {

  useEffect(()=>{
    setTimeout(()=>{
      navigation.replace('SecondScreen')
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
    <Text style={{fontSize:12, color:"#867373"}}>from</Text>
    <Text>FACEBOOK</Text>
  </View>
</View>
  )
}

export default FirstScreen;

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
    marginBottom:28,
  },

  whatsappText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#373737',
    marginTop: 4,
  },
};