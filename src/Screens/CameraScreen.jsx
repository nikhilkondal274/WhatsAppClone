import { View, Text, Image } from 'react-native'
import React from 'react'


const CameraScreen = () => {
  return (
    <View style={Styles.container}>
      <Image style={Styles.backgroundImage} source={require('../assets/BGIMG.jpg')}/>

      <Text style={Styles.cameraText}>Camera Not Working</Text>
      
    </View>
  )
}

export default CameraScreen

const Styles = {

  container:{
  
   
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  },

  backgroundImage: {
    height: '100%',
    width: '100%',
    position: 'absolute',
  },

  cameraText:{ 
    fontSize:16, 
    position: 'relative',
    color:"#3a3a3a",
  },

}