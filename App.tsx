import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import SplashScreen from './src/Screens/SplashScreen'
import FirstScreen from './src/Screens/FirstScreen'
import SecondScreen from './src/Screens/SecondScreen'
import WelcomeScreen from './src/Screens/WelcomeScreen'
import AddNumber from './src/Screens/AddNumber'
import OtpScreen from './src/Screens/OtpScreen'
import HomeScreen from './src/Screens/HomeScreen'
import TopNavBar from './src/Screens/TopNavBar'
import SingleChatScreen from './src/Screens/SingleChatScreen'









const Stack = createNativeStackNavigator()

const App = () => {

  return (
     <NavigationContainer> 

      <Stack.Navigator screenOptions={{ headerShown: false }} >
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="FirstScreen" component={FirstScreen} />
        <Stack.Screen name="SecondScreen" component={SecondScreen} />
        <Stack.Screen name="WelcomeScreen" component={WelcomeScreen} />
        <Stack.Screen name="AddNumber" component={AddNumber} />
        <Stack.Screen name="OtpScreen" component={OtpScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="TopNavBar" component={TopNavBar} />
        <Stack.Screen name="SingleChatScreen" component={SingleChatScreen} />



       

        

      </Stack.Navigator>


    </NavigationContainer>
  )
}

export default App 

