import React from 'react';
import { View, StatusBar } from 'react-native';

import MainHeader from '../components/MainHeader';
import TopNavBar from './TopNavBar';

const HomeScreen = () => {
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
