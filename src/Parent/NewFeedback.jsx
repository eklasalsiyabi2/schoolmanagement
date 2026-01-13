import React from 'react';
import { supabase } from '../Database';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, ToastAndroid } from 'react-native';
import CustomHeader from '../CustomHeader';

export default function NewFeedback({ route, navigation }) {
    const [feedbackContent, setFeedbackContent] = React.useState("");
    const [errorMessage, setErrorMessage] = React.useState(null);
    
    const { parent_id, parent_name } = route.params;

    const handleSend = async () => {
        setErrorMessage(null);

        if (feedbackContent.trim() === "") {
            setErrorMessage("Please enter your feedback.");
            return;
        }

        try {
            let { error } = await supabase
                .from('feedback')
                .insert([{
                    name: parent_name,
                    feedback_content: feedbackContent,
                    parent_id: parent_id
                }]);
    
            if (error) {
                setErrorMessage("Something went wrong. Please try again.");
            } else {
                ToastAndroid.showWithGravityAndOffset(
                    "Thank you, We've received your feedback.",
                    ToastAndroid.SHORT,
                    ToastAndroid.BOTTOM,
                    25,
                    50,
                );
                navigation.goBack();
            }
        } catch (error) {
            setErrorMessage("Something went wrong. Please try again.");
        }
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <CustomHeader navigation={navigation} />
            <View style={styles.card}>
                <Text style={styles.title}>Submit Your Feedback</Text>
                <Text style={styles.subtitle}>We value your opinion, {parent_name}.</Text>
                
                <TextInput 
                    value={feedbackContent} 
                    onChangeText={setFeedbackContent} 
                    placeholder="Write your feedback here..." 
                    style={styles.input} 
                    multiline 
                    placeholderTextColor="#999"
                />

                {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

                <TouchableOpacity onPress={handleSend} style={styles.button}>
                    <Text style={styles.buttonText}>Send Feedback</Text>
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
        minHeight: 150,
        textAlignVertical: 'top',
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 20,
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
