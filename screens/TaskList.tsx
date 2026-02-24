import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
  Animated,
  Dimensions,
} from "react-native";
import { useStore, Task } from "../store/useStore";
import TaskCard from "../components/TaskCard";

const { height: screenHeight } = Dimensions.get("window");

const TaskList = () => {
  const {
    tasks,
    isEditMode,
    toggleEditMode,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    setUrgentTask,
  } = useStore();

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskTime, setNewTaskTime] = useState("");
  const [newTaskIsTimed, setNewTaskIsTimed] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const timedTasks = tasks.filter((task) => task.isTimed && !task.isComplete);
  const normalTasks = tasks.filter((task) => !task.isTimed && !task.isComplete);
  const completedTasks = tasks.filter((task) => task.isComplete);

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      addTask({
        title: newTaskTitle.trim(),
        isTimed: newTaskIsTimed,
        time: newTaskIsTimed ? newTaskTime || "12:00 PM" : undefined,
        isComplete: false,
        isUrgent: false,
      });
      setNewTaskTitle("");
      setNewTaskTime("");
      setNewTaskIsTimed(false);
      setShowAddModal(false);
    }
  };

  const enterEditMode = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const exitEditMode = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const toggleEdit = () => {
    if (!isEditMode) {
      enterEditMode();
    } else {
      exitEditMode();
    }
    toggleEditMode();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>
        <TouchableOpacity
          style={[styles.editToggle, isEditMode && styles.editToggleActive]}
          onPress={toggleEdit}
        >
          <Text
            style={[
              styles.editToggleText,
              isEditMode && styles.editToggleTextActive,
            ]}
          >
            {isEditMode ? "✓ Done" : "✏ Edit"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Edit Mode Indicator */}
      <Animated.View style={[styles.editModeIndicator, { opacity: fadeAnim }]}>
        <Text style={styles.editModeText}>Edit Mode Active</Text>
      </Animated.View>

      {/* Task Lists */}
      <ScrollView
        style={styles.taskContainer}
        showsVerticalScrollIndicator={false}
      >
        {timedTasks.length > 0 && (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>⏰ Timed Tasks</Text>
            {timedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isEditMode={isEditMode}
                onUpdate={(updates) => updateTask(task.id, updates)}
                onDelete={() => deleteTask(task.id)}
                onToggleComplete={() => toggleTaskComplete(task.id)}
              />
            ))}
          </View>
        )}

        {normalTasks.length > 0 && (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>📝 Tasks</Text>
            {normalTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isEditMode={isEditMode}
                onUpdate={(updates) => updateTask(task.id, updates)}
                onDelete={() => deleteTask(task.id)}
                onToggleComplete={() => toggleTaskComplete(task.id)}
              />
            ))}
          </View>
        )}

        {completedTasks.length > 0 && (
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>✅ Completed</Text>
            {completedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                isEditMode={isEditMode}
                onUpdate={(updates) => updateTask(task.id, updates)}
                onDelete={() => deleteTask(task.id)}
                onToggleComplete={() => toggleTaskComplete(task.id)}
              />
            ))}
          </View>
        )}

        {tasks.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              {isEditMode
                ? "Tap + to add your first task!"
                : "No tasks yet. Tap + to add one!"}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Add Task Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowAddModal(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>

      {/* Add Task Modal */}
      <Modal
        visible={showAddModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add New Task</Text>

            <TextInput
              style={styles.input}
              placeholder="Task title"
              value={newTaskTitle}
              onChangeText={setNewTaskTitle}
              autoFocus
              returnKeyType="done"
            />

            <View style={styles.taskTypeContainer}>
              <Text style={styles.taskTypeLabel}>Task Type:</Text>
              <View style={styles.taskTypeButtons}>
                <TouchableOpacity
                  style={[
                    styles.taskTypeBtn,
                    !newTaskIsTimed && styles.taskTypeBtnActive,
                  ]}
                  onPress={() => setNewTaskIsTimed(false)}
                >
                  <Text style={styles.taskTypeBtnText}>Normal</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.taskTypeBtn,
                    newTaskIsTimed && styles.taskTypeBtnActive,
                  ]}
                  onPress={() => setNewTaskIsTimed(true)}
                >
                  <Text style={styles.taskTypeBtnText}>Timed</Text>
                </TouchableOpacity>
              </View>
            </View>

            {newTaskIsTimed && (
              <TextInput
                style={styles.input}
                placeholder="HH:MM AM/PM"
                value={newTaskTime}
                onChangeText={setNewTaskTime}
                keyboardType="numeric"
                placeholderTextColor="#999"
              />
            )}

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setShowAddModal(false)}
              >
                <Text style={styles.modalBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.addBtn]}
                onPress={handleAddTask}
                disabled={!newTaskTitle.trim()}
              >
                <Text
                  style={[
                    styles.modalBtnText,
                    !newTaskTitle.trim() && styles.disabledText,
                  ]}
                >
                  Add Task
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  editToggle: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
  },
  editToggleActive: {
    backgroundColor: "#2196F3",
  },
  editToggleText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  editToggleTextActive: {
    color: "#fff",
  },
  editModeIndicator: {
    backgroundColor: "#FFC107",
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  editModeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  taskContainer: {
    flex: 1,
    paddingVertical: 16,
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    marginLeft: 24,
    marginBottom: 12,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
    lineHeight: 24,
  },
  addButton: {
    position: "absolute",
    bottom: 32,
    right: 32,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2196F3",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addButtonText: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "bold",
    lineHeight: 36,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 12,
    marginBottom: 16,
    color: "#333",
  },
  taskTypeContainer: {
    marginBottom: 20,
  },
  taskTypeLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  taskTypeButtons: {
    flexDirection: "row",
    gap: 12,
  },
  taskTypeBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  taskTypeBtnActive: {
    backgroundColor: "#2196F3",
  },
  taskTypeBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtn: {
    backgroundColor: "#f0f0f0",
  },
  addBtn: {
    backgroundColor: "#2196F3",
  },
  modalBtnText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  disabledText: {
    opacity: 0.5,
  },
});

export default TaskList;
