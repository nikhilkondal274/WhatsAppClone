import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, } from 'react-native';
import { CountryPicker } from 'react-native-country-codes-picker';
import { useNavigation } from '@react-navigation/native';
import { Alert } from 'react-native';

const CountrySelector = () => {

const navigation = useNavigation();
const [visible, setVisible] = useState(false);
const [mobile, setMobile] = useState('');


const handleNext = () => {
  if (!mobile || mobile.trim().length < 10) {
    Alert.alert('Error', 'Mobile number not Valid.');
    return;
  }

  navigation.navigate('OtpScreen', {
    phone: country.callingCode + mobile,
  });
};





  const [country, setCountry] = useState({
    name: 'India',
    callingCode: '91',
    cca2: 'IN',
  });

  



  return (
    <View style={styles.container}>

        <TouchableOpacity
  style={styles.countryBox}
  onPress={() => setVisible(true)}
>
  <Text style={styles.countryText}>
    {country.name}
  </Text>

  <Text style={styles.arrow}>▼</Text>
</TouchableOpacity>

<CountryPicker
  visible={visible}
  countryCode={country.cca2}
  withFilter
  withCallingCode
  withFlagButton
  onClose={() => setVisible(false)}

  onSelect={(country) => {
  setCountry({
    name: country?.name?.en || country?.name,
    cca2: country?.cca2,
    callingCode: country?.callingCode?.[0] || '91',
  });

  setVisible(false);
}}
/>

      <View style={styles.line} />

      
      <View style={styles.phoneRow}>
        <Text style={styles.plus}>+</Text>
        <Text style={styles.code}>
          {country.callingCode}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Phone number"
          keyboardType="number-pad"
          value={mobile}
          onChangeText={setMobile}
        />
      </View>
      <View style={styles.greenLine} />

      <Text style={styles.note}>Carrier charges may apply</Text>

      

      
      <TouchableOpacity
      onPress={handleNext}
      style={styles.button}>
        <Text style={styles.buttonText}>NEXT</Text>
      </TouchableOpacity>

    </View>
  );
};

export default CountrySelector;

const styles = {
  

  title: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
    color: '#555',
    paddingHorizontal: 30,
  },

  countryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:"center",
    marginTop: 40,
  },

  picker: {
    marginRight: 10,
  },

  countryText: {
    fontSize: 16,
    marginRight: 5,
  },

  arrow: {
    fontSize: 12,
  },

  line: {
    width: '100%',
    height: 1,
    backgroundColor: '#000',
    marginTop: 8,
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    
  },

  plus: {
    fontSize: 16,
  },

  code: {
    fontSize: 16,
    marginHorizontal: 5,
    paddingVerticle:10,
  },

  input: {
    fontSize: 16,
    padding: 0,
  },

  note: {
    fontSize: 12,
    color: '#777',
    marginTop: 10,
  },

  greenLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#25D366',
    marginTop: 5,
  },

  button: {
    marginTop: 100,
    backgroundColor: '#25D366',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 25,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
};