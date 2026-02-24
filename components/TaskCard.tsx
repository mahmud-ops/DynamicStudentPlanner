import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Animated,
} from "react-native";
import { Task } from "../store/useStore";

interface TaskCardProps {
  task: Task;
  isEditMode: boolean;
  onUpdate: (updates: Partial<Task>) => void;
  onDelete: () => void;
  onToggleComplete: () => void;
}

const TaskCard = ({
  task,
  isEditMode,
  onUpdate,
  onDelete,
  onToggleComplete,
}: TaskCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editTime, setEditTime] = useState(task.time || "");
  const [showDelete, setShowDelete] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    setEditTitle(task.title);
    setEditTime(task.time || "");
  }, [task]);

  const handlePressIn = () => {
    if (isEditMode) {
      const timer = setTimeout(() => setShowDelete(true), 500);
      return () => clearTimeout(timer);
    }
  };

  const handlePressOut = () => {
    setShowDelete(false);
  };

  const handleSave = () => {
    onUpdate({
      title: editTitle.trim(),
      time: task.isTimed ? editTime.trim() : undefined,
    });
    setIsEditing(false);
  };

  const handleToggleType = () => {
    onUpdate({
      isTimed: !task.isTimed,
      time: !task.isTimed ? "12:00 PM" : undefined,
    });
  };

  const handleDelete = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => onDelete());
  };

  const cardStyle = [
    styles.container,
    task.isUrgent && styles.urgent,
    task.isComplete && styles.completed,
  ];

  if (isEditing) {
    return (
      <Animated.View
        style={[styles.container, { transform: [{ scale: scaleAnim }] }]}
      >
        <View style={styles.editContainer}>
          <TextInput
            style={styles.titleInput}
            value={editTitle}
            onChangeText={setEditTitle}
            placeholder="Task title"
            autoFocus
          />
          {task.isTimed && (
            <TextInput
              style={styles.timeInput}
              value={editTime}
              onChangeText={setEditTime}
              placeholder="HH:MM AM/PM"
              keyboardType="numeric"
            />
          )}
          <View style={styles.editButtons}>
            <TouchableOpacity
              style={[styles.btn, styles.btnSave]}
              onPress={handleSave}
            >
              <Text style={styles.btnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnCancel]}
              onPress={() => setIsEditing(false)}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[cardStyle, { transform: [{ scale: scaleAnim }] }]}>
      {showDelete ? (
        <View style={styles.deleteContainer}>
          <Text style={styles.deleteText}>Delete task?</Text>
          <View style={styles.deleteButtons}>
            <TouchableOpacity
              style={[styles.btn, styles.btnDelete]}
              onPress={handleDelete}
            >
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, styles.btnCancel]}
              onPress={() => setShowDelete(false)}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.cardContent}
          onPress={() => isEditMode && setIsEditing(true)}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.7}
        >
          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={[
                styles.checkbox,
                task.isComplete && styles.checkboxChecked,
              ]}
              onPress={onToggleComplete}
            >
              {task.isComplete && <Text style={styles.checkmark}>✓</Text>}
            </TouchableOpacity>
          </View>

          <View style={styles.taskInfo}>
            {task.isTimed && task.time ? (
              <View style={styles.timedTask}>
                <Text style={styles.timeText}>{task.time}</Text>
                <Text style={styles.titleText}>{task.title}</Text>
              </View>
            ) : (
              <Text style={styles.titleText}>{task.title}</Text>
            )}
          </View>

          {isEditMode && (
            <View style={styles.editIcons}>
              <TouchableOpacity
                style={[styles.iconBtn, task.isUrgent && styles.urgentIcon]}
                onPress={() => onUpdate({ isUrgent: !task.isUrgent })}
              >
                <Text style={styles.iconText}>{task.isUrgent ? "⚠" : "!"}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={handleToggleType}
              >
                <Text style={styles.iconText}>
                  {task.isTimed ? "⏰" : "📝"}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 6,
    marginHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  urgent: {
    backgroundColor: "#FFF3CD",
    borderLeftWidth: 4,
    borderLeftColor: "#FFC107",
  },
  completed: {
    backgroundColor: "#F8F9FA",
    opacity: 0.7,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#ddd",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  checkboxChecked: {
    backgroundColor: "#4CAF50",
    borderColor: "#4CAF50",
  },
  checkmark: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  taskInfo: {
    flex: 1,
  },
  timedTask: {
    flexDirection: "row",
    alignItems: "center",
  },
  timeText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2196F3",
    marginRight: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: "rgba(33, 150, 243, 0.1)",
    borderRadius: 4,
  },
  titleText: {
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  editIcons: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  urgentIcon: {
    backgroundColor: "#FFC107",
  },
  iconText: {
    fontSize: 16,
  },
  editContainer: {
    padding: 16,
  },
  titleInput: {
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 8,
    marginBottom: 12,
    color: "#333",
  },
  timeInput: {
    fontSize: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingVertical: 8,
    marginBottom: 16,
    color: "#2196F3",
  },
  editButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },
  deleteContainer: {
    padding: 16,
    alignItems: "center",
  },
  deleteText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 12,
  },
  deleteButtons: {
    flexDirection: "row",
    gap: 12,
  },
  btn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnSave: {
    backgroundColor: "#4CAF50",
  },
  btnCancel: {
    backgroundColor: "#f0f0f0",
  },
  btnDelete: {
    backgroundColor: "#f44336",
  },
  btnText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
});

export default TaskCard;
