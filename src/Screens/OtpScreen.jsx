import { View, Text, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import BackArrow from '../assets/BackArrow.svg'
import { useNavigation } from '@react-navigation/native'







const OtpScreen = () => {

const navigation = useNavigation();




  return (
    <View style={Styles.container}>

        <View style={Styles.topSide}>
        <TouchableOpacity>
        <BackArrow />
        </TouchableOpacity>
        <View style={Styles.upperArea}>
        
        <Text style={Styles.otpText}>Enter OTP Code</Text>
        </View>
        </View> 


        <View style={Styles.midArea}>
            <Text>Code has been send to +91 98******00</Text>

        <View style={Styles.pinText}>

            <TextInput
            placeholder="0"
            keyboardType="number-pad"
            maxLength={1}
            style={Styles.fourDigitText}
            />
            <TextInput
            placeholder="0"
            keyboardType="number-pad"
            maxLength={1}
            style={Styles.fourDigitText}
            />
            <TextInput
            placeholder="0"
            keyboardType="number-pad"
            maxLength={1}
            style={Styles.fourDigitText}
            />
            <TextInput
            placeholder="0"
            keyboardType="number-pad"
            maxLength={1}
            style={Styles.fourDigitText}
            />

        </View>

        <Text>Resend Code in <Text style={{color:"#23D364"}}>56</Text>sec</Text>

        </View>

        <TouchableOpacity 
        onPress={()=> navigation.navigate('HomeScreen')}
        style={Styles.verifyBtn}
        >
            <Text style={{color:"#fff", fontWeight:600}}>Verify</Text>
        </TouchableOpacity>
      
    </View>
  )
}

export default OtpScreen

const Styles = {

container:{
    padding:20,
    gap:120
} ,

upperArea:{
    
    alignItems:"center",
    margin:"auto"
},

otpText:{
    fontSize:18,
    color:"#333333",
    marginRight:20

},
topSide:{
    flexDirection:"row"
},

pinText:{
flexDirection:"row",
gap:12,


},

midArea:{
justifyContent:"center",
alignItems:"center",
textAlign:"center",
gap:40

},

fourDigitText:{
    height:52,
    width:52,
    borderWidth:1,
    borderRadius:12,
    borderColor:"#a2a2a2",
    textAlign:"center"
},
verifyBtn:{
    backgroundColor:"#23D364",
    height:46,
    marginTop:160,
    borderRadius:25,
    justifyContent:"center",
    alignItems:"center"
}


}