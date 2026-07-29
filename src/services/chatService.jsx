import firestore from '@react-native-firebase/firestore';

const chatsRef = firestore().collection('chats');

export const createChatIfNotExists = async (currentUser, otherUser) => {
  try {
    const participants = [currentUser, otherUser].sort();
    const chatId = participants.join("_");

    const chatDoc = await chatsRef.doc(chatId).get();

    if (!chatDoc.exists) {
      await chatsRef.doc(chatId).set({
        participants,
        createdAt: firestore.FieldValue.serverTimestamp(),
        lastMessage: "",
        lastMessageTime: null,
        lastMessageSender: null,
        unreadCount: {
          [currentUser]: 0,
          [otherUser]: 0,
        },
      });
    }

    return chatId;
    
  } catch (error) {
    console.log("Create Chat Error:", error);
    throw error;
  }
}; 