import firestore from '@react-native-firebase/firestore';

const usersRef = firestore().collection('users');

export const createUserIfNotExists = async (phoneNumber) => {
  const doc = await usersRef.doc(phoneNumber).get();

  if (!doc.exists()) {
    const newUser = {
      phoneNumber,
      name: '', 
      profileImage: '',
      about: 'Hey there! I am using WhatsApp.',
      online: true,
      lastSeen: firestore.FieldValue.serverTimestamp(),
      createdAt: firestore.FieldValue.serverTimestamp(),
    };

    await usersRef.doc(phoneNumber).set(newUser);

    return newUser;
  }

  return doc.data();
};


export const getAllUsers = (currentUserPhone, callback) => {
  return usersRef
  .orderBy("createdAt", "desc")
  .onSnapshot(snapshot => {
    const users = [];

    snapshot.forEach(doc => {
      if (doc.id !== currentUserPhone) {
        users.push({
          id: doc.id,
          ...doc.data(),
        });
      }
    });
    callback(users);
  });
}