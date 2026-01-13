import React from 'react'
import { supabase } from '../Database';
import { View, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, Modal, Button, ToastAndroid } from 'react-native';
import CustomHeader from '../CustomHeader';

export default function NewStudent({ navigation, route }) {
    const [name, setName] = React.useState("");
    const [classes, setClasses] = React.useState("");
    const [className, setClassName] = React.useState("");
    const [gender, setGender] = React.useState("male");
    const [modalVisible, setModalVisible] = React.useState(false);
    const [errorMessage, setErrorMessage] = React.useState(null);
    const { parent_id, parent_name } = route.params;

    React.useEffect(() => {
        loadClassData();
    }, []);

    const handleAdd = async () => {
        setErrorMessage(null);

        if (name == "" || className == "" || gender == "") {
            setErrorMessage("Please all required fields.");
            return false;
        }

        try {
            let { data, error } = await supabase
                .from('students')
                .insert([{
                    name: name,
                    class: className,
                    gender: gender,
                    parent_id: parent_id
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


    const loadClassData = async () => {
        let { data: events, error } = await supabase
            .from('classes')
            .select('*')
            .order("id", { ascending: false });

        setClasses(events);
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <CustomHeader navigation={navigation} />
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Select a Class</Text>
                        {classes && classes.map(item => (
                            <TouchableOpacity 
                                key={"class-" + item.id} 
                                style={styles.modalItem}
                                onPress={() => {
                                    setClassName(item.name);
                                    setModalVisible(false);
                                }}
                            >
                                <Text style={styles.modalItemText}>Class {item.name}</Text>
                            </TouchableOpacity>
                        ))}
                        <TouchableOpacity style={styles.modalCloseButton} onPress={() => setModalVisible(false)}>
                            <Text style={styles.modalCloseButtonText}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <View style={styles.card}>
                <Text style={styles.title}>Add New Student</Text>
                <Text style={styles.subtitle}>For Parent: {parent_name}</Text>

                <TextInput 
                    value={name} 
                    onChangeText={setName} 
                    placeholder="Student's Full Name" 
                    style={styles.input} 
                    placeholderTextColor="#999"
                />

                <Text style={styles.label}>Gender</Text>
                <View style={styles.genderContainer}>
                    <TouchableOpacity 
                        style={[styles.genderOption, gender === 'male' && styles.genderOptionSelected]} 
                        onPress={() => setGender("male")}
                    >
                        <Text style={[styles.genderOptionText, gender === 'male' && styles.genderOptionTextSelected]}>Male</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.genderOption, gender === 'female' && styles.genderOptionSelected]} 
                        onPress={() => setGender("female")}
                    >
                        <Text style={[styles.genderOptionText, gender === 'female' && styles.genderOptionTextSelected]}>Female</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.label}>Class</Text>
                <TouchableOpacity onPress={() => setModalVisible(true)}>
                    <TextInput 
                        value={className} 
                        placeholder="Select a class" 
                        style={styles.input} 
                        editable={false}
                        placeholderTextColor="#999"
                    />
                </TouchableOpacity>

                {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

                <TouchableOpacity onPress={handleAdd} style={styles.button}>
                    <Text style={styles.buttonText}>Create Student</Text>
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
    label: {
        fontSize: 14,
        color: '#444',
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        color: '#333',
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 15,
    },
    genderContainer: {
        flexDirection: 'row',
        marginBottom: 15,
    },
    genderOption: {
        flex: 1,
        padding: 15,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
        backgroundColor: '#f9f9f9',
    },
    genderOptionSelected: {
        backgroundColor: '#0b89b2',
        borderColor: '#0b89b2',
    },
    genderOptionText: {
        fontSize: 16,
        color: '#333',
        fontWeight: 'bold',
    },
    genderOptionTextSelected: {
        color: '#fff',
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
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    modalContent: {
        width: '85%',
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#333',
    },
    modalItem: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    modalItemText: {
        textAlign: 'center',
        fontSize: 18,
        color: '#0b89b2',
    },
    modalCloseButton: {
        backgroundColor: '#e74c3c',
        borderRadius: 10,
        padding: 12,
        marginTop: 20,
    },
    modalCloseButtonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 16,
    },
});
