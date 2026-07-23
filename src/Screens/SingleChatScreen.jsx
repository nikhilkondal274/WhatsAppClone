import { View, Text, StatusBar, TouchableOpacity, Image, TextInput } from 'react-native'
import React from 'react'
import Dots from '../assets/Dots.svg'
import WhiteBackArrow from '../assets/WhiteBackArrow.svg'
import Vcall from '../assets/Vcall.svg'
import Call from '../assets/Call.svg'
import Emoji from '../assets/Emoji.svg'
import Clip from '../assets/Clip.svg'
import Payment from '../assets/Payment.svg'
import CameraTwo from '../assets/CameraTwo.svg'
import Mic from '../assets/Mic.svg'
import { useRoute } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import { ImageBackground } from "react-native";







const SingleChatScreen = () => {

  const route = useRoute();
  const navigation = useNavigation();

  const {chatId,currentUser,otherUser,} = route.params;


  return (
    <View style={Styles.container}>
            <StatusBar translucent backgroundColor="transparent" />
    
          {/* Top Header */}
          <View style={Styles.topHeader}>

            <View style={Styles.leftArea}>

            <TouchableOpacity onPress={() => navigation.goBack()}> <WhiteBackArrow size={28} /> </TouchableOpacity>

            <Image source={{ uri: otherUser.profileImage || `https://i.pravatar.cc/150?u=${otherUser.phoneNumber}`,}}style={Styles.userImage}/>

            <View style={{marginLeft:4}}>
            <Text style={Styles.title}>{otherUser.name || otherUser.phoneNumber}</Text>
            <Text style={{color:'#fff', fontSize:12}}>{otherUser.online ? "Online" : "Offline"}</Text>
            </View>

            </View>
    
            <View style={Styles.rightIcons}>
              <TouchableOpacity>
                <Vcall
                  size={28}
                  color="#fff"
                />
              </TouchableOpacity>

              <TouchableOpacity>
                <Call
                  size={26}
                  color="#fff"
                />
              </TouchableOpacity>
    
              <TouchableOpacity style={{ marginLeft: 4 }}>
                <Dots
                  size={28}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>
          </View>

        <View>
            

          <ImageBackground source={require("../assets/BGIMG.jpg")} style={Styles.backgroundImage}> </ImageBackground>

         
            <View style={Styles.dateText}> <Text>Today</Text> </View> 

            
            <View style={{padding:20, marginTop:20, position:'absolute', width:'100%'}}>

                
          <View style={Styles.sentMessage}>
            <Text style={Styles.messageText}>
                Hello bhai, kaise ho?
            </Text>
            </View>

            <View style={Styles.recieveMessage}>
            <Text style={Styles.recieveText}>
                Bdiya Brother. Tum kaise ho? 
            </Text>
            </View>

            </View>

            <View style={Styles.typingArea}>

            <View style={Styles.typingBox}>

  <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
    <Emoji />

    <TextInput
      placeholder="Message"
      style={{ flex: 1 }}
      multiline
    />
  </View>

  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
    <Clip />
    <Payment />
    <CameraTwo />
  </View>

</View>

            <TouchableOpacity style={Styles.sendButton}>
            <Mic width={22} height={22}/>
            </TouchableOpacity>

            </View>



          </View>
    
        </View>
  )


}

export default SingleChatScreen

const Styles = {

    container: {
    backgroundColor: '#00A884',
    paddingTop: 45,
  },

  typingBox: {
  backgroundColor: "#fff",
  borderRadius: 25,
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 12,
  minHeight: 46,
},

  typingArea:{
    position:'absolute',
    width:'80%',
    flexDirection:'row',
    alignItems:'center',
    left:10,
    gap:10,
    bottom:130,
    
  },

  sendButton:{
    backgroundColor:'#02A884',
    width:40,
    height:40,
    borderRadius:25,
    justifyContent:'center',
    textAlign:'center',
    alignItems:'center',
  },

  sentMessage: {
    backgroundColor: '#DCF8C6',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
    borderTopRightRadius: 0,
    maxWidth: '100%',
    marginVertical: 18,
    position: 'absolute',
    right:12,
  },

  recieveMessage: {
    backgroundColor: '#2f2f2f',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderTopLeftRadius: 0,
    maxWidth: '100%',
    alignSelf: 'flex-start',
    marginVertical: 18,
    position: 'absolute',
    marginTop: 65,
    left:12,
  },

  messageText: {
    fontSize: 14,
    color: '#000',
  },
   recieveText: {
    fontSize: 14,
    color: '#ffffff',
  },

  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 18,
    justifyContent: 'space-between',
  },

  leftArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap:20
  },

  userImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
   backgroundImage: {
    height: '100%',
    width: '100%',
  },

    dateText:{
    position:'absolute',
    fontSize:12,
    backgroundColor:'#ffffff',
    paddingHorizontal:10,
    paddingVertical:2,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:10,
    marginTop:10,
    left:150,
   
  },

  


}