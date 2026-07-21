import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { sendOTP } from '../services/authService';




const PhoneInput = () => {

  const navigation = useNavigation();

  const [phoneNumber, setPhoneNumber] = useState('');


  
  const handleNext = async () => {

    try {
      const fullPhoneNumber = `+91${phoneNumber}`;

      const otp = await sendOTP(fullPhoneNumber);

      console.log("Generated OTP:", otp);

      navigation.navigate('OtpScreen', {
        phoneNumber: fullPhoneNumber,
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={{ width: '100%', marginTop: 30 }}>
      
      <TextInput
        placeholder="Phone Number"
        keyboardType="phone-pad"
        maxLength={10}
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        textAlign="center"

        style={{
          width: 140,
          borderBottomWidth: 1,
          borderBottomColor: '#008069',
          paddingVertical: 10,
          paddingHorizontal: 0,
          fontSize: 18,
          alignSelf: 'center', }} />

      <TouchableOpacity
        onPress={handleNext}
        style={{
          backgroundColor: '#008069',
          marginTop: 30,
          padding: 15,
          borderRadius: 8,
        }}
      >
        <Text
          style={{
            color: '#fff',
            textAlign: 'center',
            fontWeight: 'bold',
          }}
        >
          Next
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default PhoneInput;