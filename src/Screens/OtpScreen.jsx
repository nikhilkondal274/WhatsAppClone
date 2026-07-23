import { View, Text, TouchableOpacity, TextInput,Alert } from 'react-native'
import React, { useState, useRef } from 'react';
import BackArrow from '../assets/BackArrow.svg'
import {verifyOTP} from '../services/authService'
import { useNavigation, useRoute } from '@react-navigation/native';
import { createUserIfNotExists } from '../services/userService';
import AsyncStorage from '@react-native-async-storage/async-storage';







const OtpScreen = () => {

const navigation = useNavigation();
const route = useRoute();
const {phoneNumber} = route.params;
const [otp, setOtp] = useState(["", "", "", ""]);
const inputRefs = useRef([]);




const handleOtpChange = (value, index) => {

const newOtp = [...otp];
newOtp[index] = value;
setOtp(newOtp);

if (value && index <3){
    inputRefs.current[index + 1]?.focus();
}
};


const handleKeyPress = (e,index) => {
if(
    e.nativeEvent.key === 'Backspace' &&
    otp[index] === '' &&
    index > 0
) {
    inputRefs.current [index - 1]?.focus();
}
};



const handleVerifyOTP = async () => {
  const enterOTP = otp.join("");

  try {
    const result = await verifyOTP(phoneNumber, enterOTP);


    if (result.success) {
  await createUserIfNotExists(phoneNumber);
  await AsyncStorage.setItem("currentUser", phoneNumber);
  navigation.replace('HomeScreen');
}

  } catch (e) {
    console.log("ERROR:", e);
  }
};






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

            <Text>Code has been send to<Text style={Styles.phoneNumber}> {phoneNumber}</Text></Text>

        <View style={Styles.pinText}>

            <TextInput
            ref={(ref) => (inputRefs.current[0] = ref)}
            value={otp[0]}
            onChangeText={(text)=>handleOtpChange(text,0)}
            onKeyPress={(e) => handleKeyPress(e, 0)}
            placeholder="0"
            keyboardType="number-pad"
            maxLength={1}
            style={Styles.fourDigitText}
            />


            <TextInput
             ref={(ref) => (inputRefs.current[1] = ref)}
            value={otp[1]}
            onChangeText={(text)=>handleOtpChange(text,1)}
            onKeyPress={(e) => handleKeyPress(e, 1)}
            placeholder="0"
            keyboardType="number-pad"
            maxLength={1}
            style={Styles.fourDigitText}
            />


            <TextInput
             ref={(ref) => (inputRefs.current[2] = ref)}
            value={otp[2]}
            onChangeText={(text)=>handleOtpChange(text,2)}
            onKeyPress={(e) => handleKeyPress(e, 2)}
            placeholder="0"
            keyboardType="number-pad"
            maxLength={1}
            style={Styles.fourDigitText}
            />


            <TextInput
             ref={(ref) => (inputRefs.current[3] = ref)}
            value={otp[3]}
            onChangeText={(text)=>handleOtpChange(text,3)}
            onKeyPress={(e) => handleKeyPress(e, 3)}
            placeholder="0"
            keyboardType="number-pad"
            maxLength={1}
            style={Styles.fourDigitText}
            />

        </View>

            <View style={{flexDirection:"row", gap:4}}>
           <TouchableOpacity><Text style={{color:"#4d4d4d", textDecorationLine: 'underline'}}>Resend</Text></TouchableOpacity>  
           <Text>Code in <Text style={{color:"#23D364"}}>56</Text>sec</Text>
            </View>

        </View>

        <TouchableOpacity 
        onPress={handleVerifyOTP}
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
},

phoneNumber:{
    color:"#23D364",
    fontWeight:700,
}


}