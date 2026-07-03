import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import Camera from '../assets/Camera.svg'
import Dots from '../assets/Dots.svg'
import Search from '../assets/Search.svg'

const MainHeader = () => {
  return (
    <View style={Styles.container}>
        <StatusBar translucent backgroundColor="transparent" />

      {/* Top Header */}
      <View style={Styles.topHeader}>
        <Text style={Styles.title}>WhatsApp</Text>

        <View style={Styles.rightIcons}>
          <TouchableOpacity>
            <Search
              size={28}
              color="#fff"
            />
          </TouchableOpacity>

          <TouchableOpacity style={{ marginLeft: 20 }}>
            <Dots
              size={28}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );
};

export default MainHeader;

const Styles = {
  container: {
    backgroundColor: '#00A884',
    paddingTop: 45,
  },

  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 18,
  },

  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },

  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:12
  },

  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 10,
    padding:20
  },

  tab: {
    flex: 1,
    alignItems: 'center',
  },

  tabText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  indicator: {
    width: '20%',
    height: 3,
    backgroundColor: '#fff',
    marginLeft: 50,
  },
}