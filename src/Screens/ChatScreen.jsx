import { View, Text, Image } from 'react-native'
import React from 'react'
import NewChatButton from '../components/NewChatButton'
import ChatList from '../components/ChatList';


const ChatScreen = () => {
  return (


          <View style={Styles.container}>


          <View style={{ flex: 1, width: '90%' }}>
          <ChatList />
          </View>


          <View style={Styles.newChatButton}>
            <NewChatButton />
          </View>

        </View>


  )
}

export default ChatScreen


const Styles = {

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cameraText: {
    fontSize: 20,
    color: '#3a3a3a',
  },

  newChatButton: {
    position: 'absolute',
    bottom: 25,
    right: 20,
  },

};