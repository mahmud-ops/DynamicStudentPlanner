import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { useStore } from '../store/useStore';
import { fetchTechNews } from '../services/api';
import { firebaseApp } from '../services/firebase'; // Verify it imports without error

const Home = () => {
  const { count, increment, decrement } = useStore();

  useEffect(() => {
    console.log('Home Screen Mounted');
    console.log('Firebase App status:', firebaseApp ? 'Initialized' : 'Failed');
    
    const getNews = async () => {
      try {
        await fetchTechNews();
      } catch (error) {
        console.error('Initial fetch failed', error);
      }
    };

    getNews();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Welcome to Dynamic Student Planner</Text>
      
      <View style={styles.counterContainer}>
        <Text style={styles.countText}>Counter: {count}</Text>
        <View style={styles.buttonRow}>
          <Button title="Increment" onPress={increment} />
          <Button title="Decrement" onPress={decrement} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  welcome: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  counterContainer: {
    alignItems: 'center',
    marginTop: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    width: '100%',
  },
  countText: {
    fontSize: 20,
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
});

export default Home;
