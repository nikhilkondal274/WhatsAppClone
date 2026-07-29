import React, { useEffect, useState } from 'react';
import { getAllUsers } from '../services/userService';
import {View,Text,FlatList,Image,TouchableOpacity,} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createChatIfNotExists } from "../services/chatService";
import ImageViewing from "react-native-image-viewing";


// import MessageTick from '../components/MessageTick'; 


// const chats = [
//   {
//     id: '1',
//     name: 'Aron',
//     message: 'Yeah ! i Know, Thanks for the update. I will check it out.',
//     time: '5:27 am',
//     unread: 4,
//     image:'https://randomuser.me/api/portraits/men/1.jpg',
//   },

//   {
//     id: '2',
//     name: 'Abelson',
//     message: 'Curabitur finibus dictum nisl...',
//     time: 'Yesterday',
//     status: 'delivered',
//     image:'https://randomuser.me/api/portraits/men/2.jpg',
//   },

//   {
//     id: '3',
//     name: 'Cathor',
//     message: '📷 Photo',
//     unread: 2,
//     time: '23/06/2022',
//     image:'https://randomuser.me/api/portraits/men/3.jpg',
//   },

//   {
//     id: '4',
//     name: 'Steven',
//     message: '📄 Document.pdf (1 page)',
//     time: '23/06/2022',
//     status: 'read',
//     image:'https://randomuser.me/api/portraits/men/7.jpg',
//   },

//   {
//     id: '5',
//     name: 'Franklin',
//     message: 'Morbi viverra sit amet nunc',
//     time: '22/06/2022',
//     status: 'read',
//     image:'https://randomuser.me/api/portraits/women/8.jpg',
//   },


//   {
//     id: '6',
//     name: 'Henry Ward',
//     message: 'Morbi rhoncus sit amet felis...',
//     time: '20/06/2022',
//     status: 'read',
//     image:'https://randomuser.me/api/portraits/women/2.jpg',
//   },

//   {
//     id: '7',
//     name: 'Jacob Jones',
//     message: '👍🏻👍🏻',
//     time: '19/06/2022',
//     status: 'read',
//     image:'https://randomuser.me/api/portraits/men/5.jpg',
//   },

//   {
//     id: '8',
//     name: 'Steven',
//     message: '📄 Document.pdf (1 page)',
//     time: '23/06/2022',
//     status: 'read',
//     image:'https://randomuser.me/api/portraits/men/2.jpg',
//   },

//   {
//     id: '9',
//     name: 'Aliza',
//     message: 'Morbi viverra sit amet nunc',
//     time: '22/06/2022',
//     status: 'read',
//     image:'https://randomuser.me/api/portraits/women/13.jpg',
//   },


//   {
//     id: '10',
//     name: 'Henry Ward',
//     message: 'Morbi rhoncus sit amet felis...',
//     time: '20/06/2022',
//     status: 'read',
//     image:'https://randomuser.me/api/portraits/women/18.jpg',
//   },


//   {
//     id: '11',
//     name: 'Jacob Jones',
//     message: '👍🏻👍🏻',
//     time: '19/06/2022',
//     status: 'read',
//     image:'https://randomuser.me/api/portraits/men/12.jpg',
//   },


// ];

const ChatList = () => {


const [users, setUsers] = useState([]);
const navigation = useNavigation(); 
const [visible, setVisible] = useState(false);
const [selectedImage, setSelectedImage] = useState("");
 


const openChat = async (user) => {
  try{
    const currentUser = await AsyncStorage.getItem("currentUser");

    const chatId = await createChatIfNotExists(

      currentUser,
      user.phoneNumber
    );


    navigation.navigate("SingleChatScreen", {
      chatId,
      currentUser,
      otherUser: user,
    });
    
  }catch (error){
    console.log("Open Chat Error:", error);
    Alert.alert("Error", "Unable to open chat.");
  }
}




 useEffect(() => {
    let unsubscribe;

    const loadUsers = async () => {
      const currentUser = await AsyncStorage.getItem("currentUser");

      console.log("Current User:", currentUser);

      unsubscribe = getAllUsers(currentUser, (users) => {
        console.log("Firestore Users:", users);
        setUsers(users);
      });
    };

    loadUsers();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  


  const renderItem = ({ item }) => (

    <TouchableOpacity

    onPress={()=> openChat(item)}

    style={Styles.chatItem}>

    <TouchableOpacity
  onPress={() => {
    setSelectedImage(
      item.profileImage ||
      `https://i.pravatar.cc/150?u=${item.phoneNumber}`
    );
    setVisible(true);
  }}
>
  <Image
    source={{
      uri:
        item.profileImage ||
        `https://i.pravatar.cc/150?u=${item.phoneNumber}`,
    }}
    style={Styles.avatar}
  />
</TouchableOpacity>

    
      <View style={Styles.middle}>

        <Text style={Styles.name}>{item.name || item.phoneNumber}</Text>

      <View style={{flexDirection:'row',alignItems:'center', textAlign:'center', marginTop:5, gap:4}}>

        {/* <MessageTick status={item.status} /> */}

        <Text style={Styles.message} numberOfLines={1}>
          {item.about}
        </Text>
        </View>


      </View>

      <View style={Styles.right}>
        <Text style={Styles.time}>Now</Text>

        {/* {item.unread ? (
          <View style={Styles.badge}>
            <Text style={Styles.badgeText}>
              {item.unread}
            </Text>
          </View>
        ) : null} */}


      </View>
    </TouchableOpacity>
  );

  return (
    <View>
    <FlatList
      data={users}
      keyExtractor={item => item.id}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
    />
    
    <ImageViewing
      images={[{ uri: selectedImage }]}
      imageIndex={0}
      visible={visible}
      onRequestClose={() => setVisible(false)}
    />
    </View>
    
  );
};

export default ChatList;

const Styles ={
  chatItem: {
    flexDirection: 'row',
    paddingVertical: 10,
    alignItems: 'center',
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 30,
  },

  middle: {
    flex: 1,
    marginLeft: 15,
    
  },

  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },

  message: {
    fontSize: 13,
    color: '#8e8e8e',
    
  },

  right: {
    alignItems: 'flex-end',
  },

  time: {
    fontSize: 12,
    color: '#8e8e8e',
  },

  badge: {
    backgroundColor: '#25D366',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },

  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
};