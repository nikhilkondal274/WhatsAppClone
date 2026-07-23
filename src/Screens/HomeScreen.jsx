import React from 'react';
import { View, StatusBar } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import MainHeader from '../components/MainHeader';
import TopNavBar from './TopNavBar';
import { useEffect } from 'react';

const HomeScreen = () => {


   useEffect(() => {

    const getCurrentUser = async () => {
      const phone = await AsyncStorage.getItem("currentUser");
      console.log("Current User :", phone);
    };

    getCurrentUser();

  }, []);

  





  return (
    <View style={{ flex: 1 }}>
      <StatusBar translucent backgroundColor="transparent" />
      
      <MainHeader />

      <View style={{ flex: 1 }}>
        <TopNavBar />
      </View>
    </View>
  );
};

export default HomeScreen;

const Styles = {

midArea:{
    padding:20,
}

}
