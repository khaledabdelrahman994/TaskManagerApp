import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import TaskInput from './components/TaskInput';
import TaskItem from './components/TaskItem';

export default function App () {
  const [tasks, setTasks] = useState([]);

  const addTask = (taskText) => {
    setTasks([
      ...tasks,
      { id: Date.now().toString(), text: taskText, completed: false }
    ]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (<View style={styles.container}> <Text style={styles.title}>📝 Task Manager</Text>


    <TaskInput onAddTask={addTask} />

    {tasks.length === 0 ? (
      <Text style={styles.empty}>No tasks yet... add one 👇</Text>
    ) : (
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onDelete={deleteTask}
            onToggle={toggleTask}
          />
        )}
      />
    )}
  </View>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: '#f5f5f5'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center'
  },
  empty: {
    textAlign: 'center',
    marginTop: 20,
    color: 'gray'
  }
});
