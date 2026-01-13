import React from 'react'
import { supabase } from '../Database';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, ToastAndroid } from 'react-native';
import CustomHeader from '../CustomHeader';

export default function NewClass({ navigation }) {
    const [name, setName] = React.useState("");
    const [errorMessage, setErrorMessage] = React.useState(null);

    const handleAdd = async () => {
        setErrorMessage(null);

        if (name == "") {
            setErrorMessage("Please enter class name.");
            return false;
        }

        try {
            let { data, error } = await supabase
                .from('classes')
                .insert([{
                    name: name,
                }]);
    
            if (error) {
                setErrorMessage("Something went wrong...");
            } else {
                ToastAndroid.showWithGravityAndOffset(
                    'Creation Successful.',
                    ToastAndroid.SHORT,
                    ToastAndroid.BOTTOM,
                    25,
                    50,
                );
                navigation.replace("Classes List");
            }
        } catch (error) {
            setErrorMessage("Something went wrong...");
        }


    }
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <CustomHeader navigation={navigation} />
            <View style={styles.card}>
                <Text style={styles.title}>Create New Class</Text>

                <TextInput 
                    value={name} 
                    onChangeText={setName} 
                    placeholder="Enter class name (e.g., 1A, 2B)" 
                    style={styles.input} 
                    placeholderTextColor="#999"
                />

                {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

                <TouchableOpacity onPress={handleAdd} style={styles.button}>
                    <Text style={styles.buttonText}>Create Class</Text>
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
    button: {
        backgroundColor: '#0b89b2',
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 10,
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
