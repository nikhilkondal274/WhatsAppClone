import firestore from '@react-native-firebase/firestore';

const chatsRef = firestore().collection('chats');
const messagesRef = firestore().collection('messages');


export const createChatIfNotExists = async (currentUser,otherUser) => {

    const participants = [currentUser, otherUser].sort();
    const chatId = participants.join("_");
    const chatDoc = await chatsRef.doc(chatId).get();

    if(!chatDoc.exists) {
        await chatsRef.doc(chatId).set({
            participants,
            createdAt: firestore.FieldValue.serverTimestamp(),
            lastMessage: "",
            lastMessageTime: null,
        });
    }
    return chatId;

};

