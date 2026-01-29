import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

type TaskItemProps = {
  index: number;
  item: {
    id: string;
    tasks: string;
  };
  handleDelete: (id: string) => void;
};

const TaskItem = ({ index, item, handleDelete }: TaskItemProps) => {
  return (
    <Pressable onPress={handleDelete.bind(this, item.id)}>
      <Text style={styles.taskItem}>
        {index + 1}:{item.tasks}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  taskItem: {
    margin: 10,
    padding: 15,
    borderRadius: 20,
    backgroundColor: "green",
    color: "white",
  },
});
export default TaskItem;
