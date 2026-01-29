import React, { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import AddTask from "./ui/AddTask";
import TaskItem from "./ui/TaskItem";

const Task = () => {
  type Task = {
    id: string;
    tasks: string;
  };

  const [showModal, setShowModal] = useState(false);
  const [taskList, setTaskList] = useState<Task[]>([]);

  const handleModal = () => {
    setShowModal(true);
  };

  const handleHideModal = () => {
    setShowModal(false);
  };
  const handleAddTaskButton = (tasks: string): void => {
    setTaskList((prevTask) => [
      ...prevTask,
      { tasks: tasks, id: Math.random().toString() },
    ]);
    handleHideModal();
  };

  //handle Delete

  const handleDelete = (id: string) => {
    setTaskList((currentList) => currentList.filter((t) => t.id !== id));
    console.log("Delete task");
  };

  return (
    <View style={styles.container}>
      {showModal && (
        <AddTask
          handleHideModal={handleHideModal}
          handleAddTaskButton={handleAddTaskButton}
        />
      )}
      <Button title="Add Task" onPress={handleModal} />
      <Text style={styles.border}></Text>
      {taskList.length > 0 ? (
        <Text style={styles.textTitle}>Your Task:</Text>
      ) : (
        <Text style={styles.textTitle}>No Task:</Text>
      )}
      <FlatList
        data={taskList}
        renderItem={({ item, index }) => {
          return (
            <TaskItem handleDelete={handleDelete} item={item} index={index} />
          );
        }}
        keyExtractor={(item, index) => {
          return index.toString();
        }}
      />

      {/* <ScrollView> */}
      {/* {taskList.map((taskItem, index) => (
                  <Text style={styles.taskItem} key={index}>
                    {taskItem}
                  </Text>
                ))} */}
      {/* </ScrollView> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 50,
    paddingTop: 50,
    paddingHorizontal: 15,
  },

  textTitle: {
    fontSize: 26,
    marginTop: 10,
    color: "blue",
    fontWeight: "bold",
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc",
  },
});

export default Task;
