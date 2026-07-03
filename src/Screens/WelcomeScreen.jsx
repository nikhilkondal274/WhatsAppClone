import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'


const WelcomeScreen = () => {

const navigation = useNavigation()


  return (
    <View style={Styles.container}>

        <View style={Styles.innerArea}>
      <Text style={Styles.welcomeText}>Welcome to WhatsApp</Text>

      <Image source={require('../assets/CircleBg.png')} style={Styles.circleBg}/>

      <Text style={Styles.policyText}>Read our <Text style={{color:"#0C42CC"}}> Privacy Policy. </Text> Tap “Agree and continue” to accept the <Text style={{color:"#0C42CC"}}> Teams of Service.</Text></Text>


      <TouchableOpacity
      onPress={()=>navigation.navigate('AddNumber')}
      style={Styles.agreeBtn}>
        <Text style={{color:"#ffffff"}}>  Agree and continue</Text>
      </TouchableOpacity>
    </View>

    <View style={Styles.fbText} >
        <Text style={{fontSize:12, color:"#867373"}}>from</Text>
        <Text>FACEBOOK</Text>
      </View>

    </View>
  )
}

export default WelcomeScreen

const Styles = {

container:{
    padding:20,
    backgroundColor:"#FFFFFF",
    height:"100%",
    gap:120,
    
},

innerArea:{
justifyContent:"center",
alignItems:"center",
textAlign:"center",
gap:26,
marginTop:36,

},

policyText: {
  textAlign: 'center',
  marginTop: 20,
  paddingHorizontal: 16,
  lineHeight: 20,
  color: '#667781',
},

welcomeText:{
    fontSize:24,
    fontWeight:700,
    
    
},

circleBg:{
    height:250,
    width:250,
    

},

agreeBtn:{
    backgroundColor:"#23D364",
    height:40,
    paddingHorizontal: 68,
    justifyContent:"center",
    alignItems:"center",
    textAlign:"center",
    borderRadius:25

},


 fbText:{
    justifyContent: 'center',
    alignItems: 'center',
  },



}