import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function TaskInput ({ onAddTask }) {
    const [text, setText] = useState('');

    const handleAdd = () => {
        if (text.trim() === '') return;
        onAddTask(text);
        setText('');
    };

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Enter a task..."
                style={styles.input}
                value={text}
                onChangeText={setText}
            />
.
            <TouchableOpacity style={styles.button} onPress={handleAdd}>
                <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
        </View>


    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginBottom: 15
    },
    input: {
        flex: 1,
        backgroundColor: 'white',
        padding: 10,
        borderRadius: 10,
        marginRight: 10,
        elevation: 2
    },
    button: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 15,
        justifyContent: 'center',
        borderRadius: 10
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold'
    }
});
