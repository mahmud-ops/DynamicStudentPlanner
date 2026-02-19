import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TaskCard = () => {
  return (
    <View style={styles.container}>
      <Text>Task Card Placeholder</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
  },
});

export default TaskCard;
