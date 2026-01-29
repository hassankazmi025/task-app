import { useState } from "react";
import {
  Alert,
  Button,
  Modal,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

const AddTask = ({
  handleAddTaskButton,
  handleHideModal,
}: {
  handleAddTaskButton: (task: string) => void;
  handleHideModal: () => void;
}) => {
  const [tasks, setTasks] = useState("");

  const handleInput = (text: string) => {
    setTasks(text);
  };

  const addTask = () => {
    if (!tasks) {
      return Alert.alert("Please Add Task");
    }
    handleAddTaskButton(tasks);
  };

  return (
    <Modal>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Add your Tasks"
          style={styles.inputBox}
          onChangeText={handleInput}
          value={tasks}
        />
        <View style={styles.btnGroup}>
          <View style={styles.btn}>
            <Button title="Add Task" onPress={addTask} />
          </View>
          <View style={styles.btn}>
            <Button title="Cancel" onPress={handleHideModal} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  inputBox: {
    width: "75%",
    borderWidth: 1,
    borderColor: "#cccccc",
    borderRadius: 10,
    padding: 8,
    paddingLeft: 15,
  },
  btnGroup: {
    flexDirection: "row",
    marginTop: 20,
  },
  btn: {
    width: "40%",
    marginHorizontal: 20,
  },
});

export default AddTask;
