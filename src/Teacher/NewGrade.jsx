import React from 'react'
import { supabase } from '../Database';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, ToastAndroid } from 'react-native';
import CustomHeader from '../CustomHeader';

export default function NewReport({ navigation, route }) {
    const [grade, setGrade] = React.useState("");
    const [gradeNote, setGradeNote] = React.useState("");
    const [errorMessage, setErrorMessage] = React.useState(null);
    const { student_id, class_no } = route.params;

    const handleAdd = async () => {
        setErrorMessage(null);

        if (grade == "" || gradeNote == "") {
            setErrorMessage("Please all required fields.");
            return false;
        }

        let { data, error } = await supabase
            .from('grades')
            .insert([{
                class: class_no,
                note: gradeNote,
                grade: grade,
                student_id: student_id
            }]);

        if (error) {
            setErrorMessage("Something went wrong.");
        } else {
            ToastAndroid.showWithGravityAndOffset(
                'Creation Successful.',
                ToastAndroid.SHORT,
                ToastAndroid.BOTTOM,
                25,
                50,
            );
            navigation.goBack();
        }

    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <CustomHeader navigation={navigation} />
            <View style={styles.card}>
                <Text style={styles.title}>Add New Grade</Text>
                <Text style={styles.subtitle}>For Class {class_no}</Text>

                <TextInput 
                    value={grade} 
                    onChangeText={setGrade} 
                    placeholder="Enter Grade (e.g., A+, 95)" 
                    style={styles.input} 
                    placeholderTextColor="#999"
                />
                
                <TextInput 
                    value={gradeNote} 
                    onChangeText={setGradeNote} 
                    placeholder="Add a note" 
                    style={[styles.input, styles.textArea]} 
                    multiline 
                    placeholderTextColor="#999"
                />
                
                {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

                <TouchableOpacity onPress={handleAdd} style={styles.button}>
                    <Text style={styles.buttonText}>Create</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    contentContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 25,
    },
    input: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        color: '#333',
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 20,
    },
    textArea: {
        minHeight: 120,
        textAlignVertical: 'top',
    },
    button: {
        backgroundColor: '#0b89b2',
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    errorMessage: {
        color: "#c0392b",
        padding: 10,
        marginVertical: 10,
        backgroundColor: "#fbe9e7",
        borderRadius: 8,
        textAlign: 'center',
        fontWeight: '500',
    }
});
