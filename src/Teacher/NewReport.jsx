import React from 'react'
import { supabase } from '../Database';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, ToastAndroid } from 'react-native';
import CustomHeader from '../CustomHeader';

export default function NewReport({ navigation, route }) {
    const [title, setTitle] = React.useState("");
    const [reportContent, setReportContent] = React.useState("");
    const [errorMessage, setErrorMessage] = React.useState(null);
    const { student_id, class_no } = route.params;

    const handleAdd = async () => {
        setErrorMessage(null);

        if (title == "" || reportContent == "") {
            setErrorMessage("Please all required fields.");
            return false;
        }

        try {
            let { data, error } = await supabase
                .from('students_reports')
                .insert([{
                    title: title,
                    report_content: reportContent,
                    class: class_no,
                    student_id: student_id
                }]);
    
            if (error) {
                setErrorMessage("Something wentwrong.");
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
        } catch (error) {
            setErrorMessage("Something wentwrong.");
        }
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <CustomHeader navigation={navigation} />
            <View style={styles.card}>
                <Text style={styles.title}>Create New Report</Text>
                <Text style={styles.subtitle}>For Class {class_no}</Text>

                <TextInput 
                    value={title} 
                    onChangeText={setTitle} 
                    placeholder="Report Title" 
                    style={styles.input} 
                    placeholderTextColor="#999"
                />
                
                <TextInput 
                    value={reportContent} 
                    onChangeText={setReportContent} 
                    placeholder="Write the report content here..." 
                    style={[styles.input, styles.textArea]} 
                    multiline 
                    placeholderTextColor="#999"
                />
                
                {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

                <TouchableOpacity onPress={handleAdd} style={styles.button}>
                    <Text style={styles.buttonText}>Create Report</Text>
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
        minHeight: 150,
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
