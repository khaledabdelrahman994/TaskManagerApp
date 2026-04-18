import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TaskItem ({ task, onDelete, onToggle }) {
    return (<View style={styles.card}>
        <TouchableOpacity onPress={() => onToggle(task.id)} style={styles.textContainer}>
            <Text style={[styles.text, task.completed && styles.completed]}>
                {task.text} </Text> </TouchableOpacity>


        <TouchableOpacity onPress={() => onDelete(task.id)}>
            <Text style={styles.delete}>❌</Text>
        </TouchableOpacity>
    </View>


    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        elevation: 3
    },
    textContainer: {
        flex: 1
    },
    text: {
        fontSize: 16
    },
    completed: {
        textDecorationLine: 'line-through',
        color: 'gray'
    },
    delete: {
        fontSize: 18
    }
});
