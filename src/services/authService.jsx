import firestore from '@react-native-firebase/firestore';



const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000).toString();
};

export const sendOTP = async (phoneNumber) => {
  const otp = generateOTP();

  await firestore()
    .collection("otp_verifications")
    .doc(phoneNumber)
    .set({
      phoneNumber,
      otp,
      verified: false,
      createdAt: firestore.FieldValue.serverTimestamp(),
      expiresAt: Date.now() + 5 * 60 * 1000,
    });

  return otp;
};






export const verifyOTP = async (phoneNumber, enteredOTP) => {

  try {
    const document = await firestore()
      .collection("otp_verifications")
      .doc(phoneNumber)
      .get();

    if (!document.exists) {
      return {
        success: false,
        message: "OTP not found",
      };
    }

    const data = document.data();

    if (Date.now() > data.expiresAt) {
      return {
        success: false,
        message: "OTP Expired",
      };
    }

    if (data.otp !== enteredOTP) {
      return {
        success: false,
        message: "Invalid OTP",
      };
    }

    await firestore()
      .collection("otp_verifications")
      .doc(phoneNumber)
      .update({
        verified: true,
      });

    return {
      success: true,
      message: "OTP Verified",
    };

  } catch (error) {
    throw error;
  }
};
