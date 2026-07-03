import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import NewChat from '../assets/NewChat.svg'

const NewChatButton = () => {
    
  return (
    <View style={Styles.container}>
        <TouchableOpacity>
      <NewChat width={24} height={24}/>
      </TouchableOpacity>
    </View>
  )
}

export default NewChatButton

const Styles = {

    container:{
        backgroundColor:"#00A884",
        borderRadius:50,
        padding:18,
    }


}