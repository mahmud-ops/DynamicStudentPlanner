import React, { useEffect } from "react";
import { StyleSheet, Text, View, Button, TouchableOpacity } from "react-native";
import { useStore } from "../store/useStore";
import { fetchTechNews } from "../services/api";
import { firebaseApp } from "../services/firebase"; // Verify it imports without error

const Home = ({ navigation }: { navigation: any }) => {
  const { count, increment, decrement } = useStore();

  useEffect(() => {
    console.log("Home Screen Mounted");
    console.log("Firebase App status:", firebaseApp ? "Initialized" : "Failed");

    const getNews = async () => {
      try {
        await fetchTechNews();
      } catch (error) {
        console.error("Initial fetch failed", error);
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

      <TouchableOpacity
        style={styles.taskButton}
        onPress={() => navigation.navigate("TaskList")}
        activeOpacity={0.8}
      >
        <Text style={styles.taskButtonText}>📋 View Tasks</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  welcome: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
  },
  counterContainer: {
    alignItems: "center",
    marginTop: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    width: "100%",
  },
  countText: {
    fontSize: 20,
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
  taskButton: {
    marginTop: 30,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: "#2196F3",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  taskButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default Home;
