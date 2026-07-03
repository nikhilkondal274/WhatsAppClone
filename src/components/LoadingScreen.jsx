import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Progress from 'react-native-progress';

const LoadingScreen = () => {
  return (
    <View style={styles.container}>
      <Progress.CircleSnail
        size={40}
        color={['#00C896']}
        thickness={3}
      />

      
    </View>
  );
};

export default LoadingScreen;

const styles = StyleSheet.create({
    
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  
});