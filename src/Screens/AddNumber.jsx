import { View, Text,StatusBar } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import PhoneInput from '../components/PhoneInput';





const AddNumber = () => {

  const navigation = useNavigation();


  return (
    <View style={Styles.container}>
      <StatusBar
        translucent={false}
        backgroundColor="#008069"
        barStyle="light-content" />

        <View style={Styles.enterNumber}>
      <Text style={Styles.numberText}>Enter your phone number</Text>

      <Text style={Styles.policyText}>WhatsApp will need to verify your phone number.<Text style={{color:"#0C42CC"}}> What’s my number?</Text></Text>

    <View style={{ width: '45%', alignItems: 'center', marginTop: 20 }}>
        <PhoneInput navigation={navigation} />
    </View>

      </View>

    </View>
  )
}

export default AddNumber

const Styles = {

    container:{
        padding:20,
    },

    enterNumber:{
        justifyContent:"center",
        alignItems:"center",
        textAlign:"center",
    },
    numberText:{
        fontSize:20,
        fontWeight:700,
    },
    policyText: {
  textAlign: 'center',
  marginTop: 20,
  paddingHorizontal: 20,
  lineHeight: 20,
  color: '#667781',
},

}