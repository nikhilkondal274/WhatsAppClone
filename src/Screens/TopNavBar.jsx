import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import ChatScreen from './ChatScreen';
import StatusScreen from './StatusScreen';
import CallScreen from './CallScreen';
import CameraScreen from './CameraScreen'
import Camera from '../assets/Camera.svg'
import { Dimensions } from 'react-native';

const Tab = createMaterialTopTabNavigator();



const screenWidth = Dimensions.get('window').width;
const cameraWidth = 90;
const otherWidth = 90;


export default function TopNavBar() {

  return (

    <Tab.Navigator
    
    initialRouteName="Chats"
    initialLayout={{ width: screenWidth }}
      screenOptions={{
        
        tabBarStyle: {
          backgroundColor: '#00A884',
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
          height: 3,
        },
        tabBarLabelStyle: {
          fontWeight: 'bold',
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#ffffff',
        swipeEnabled: true,
        tabBarScrollEnabled: true,
      }}>

        <Tab.Screen
          name="Camera"
          component={CameraScreen}
          options={{
            tabBarLabel: ({ color }) => (
              <Camera size={22} color={color} />
            ),
            tabBarItemStyle: {width: cameraWidth}}}/>

      <Tab.Screen name="Chats" component={ChatScreen}  options={{tabBarItemStyle: {width: otherWidth}, tabBarItemStyle: {width: otherWidth}}} />
      <Tab.Screen name="Status" component={StatusScreen}  options={{tabBarItemStyle: {width: otherWidth}, tabBarItemStyle: {width: otherWidth}}} />
      <Tab.Screen name="Calls" component={CallScreen}  options={{tabBarItemStyle: {width: otherWidth},  tabBarItemStyle: {width: otherWidth}}} />
      
    </Tab.Navigator>

    
  );
  
}
