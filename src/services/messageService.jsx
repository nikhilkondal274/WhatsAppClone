import firestore from '@react-native-firebase/firestore';

const chatsRef = firestore().collection('chats');

export const sendMessage = async (
  chatId,
  senderId,
  receiverId,
  text,
) => {
  try {

    const messageData = {
      text,
      senderId,
      receiverId,
      createdAt: firestore.FieldValue.serverTimestamp(),
    };

    await chatsRef
      .doc(chatId)
      .collection("messages")
      .add(messageData);

    console.log("Message Sent Successfully");

  } catch (error) {
    console.log("Send Message Error:", error);
    throw error;
  }
};


export const getMessages = (chatId, callback) => {

  return chatsRef
  .doc(chatId)
  .collection("messages")
  .orderBy("createdAt", "asc")
  .onSnapshot(snapshot => {

    const messages = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(messages)

  });


};
