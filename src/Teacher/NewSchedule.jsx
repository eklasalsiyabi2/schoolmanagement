import React from 'react'
import { supabase } from '../Database';
import { View, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, Modal, Button, ToastAndroid } from 'react-native';
import CustomHeader from '../CustomHeader';
import DatePicker from 'react-native-date-picker'

export default function NewSchedule({ navigation, route }) {
    const [name, setName] = React.useState("");
    const [day, setDay] = React.useState("");
    const [time, setTime] = React.useState(new Date());
    const [modalVisible, setModalVisible] = React.useState(false);
    const [open, setOpen] = React.useState(false)
    const [errorMessage, setErrorMessage] = React.useState(null);
    const { class_no } = route.params;
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

    const handleAdd = async () => {
        setErrorMessage(null);

        if (name == "" || day == "") {
            setErrorMessage("Please all required fields.");
            return false;
        }

        try {
            let { data, error } = await supabase
                .from('schedule')
                .insert([{
                    name: name,
                    class_name: class_no,
                    day: day,
                    time: time.toLocaleTimeString("en-GB").slice(0, 5)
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
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalBackdrop}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Select a Day</Text>
                        {days.map(day_name => (
                            <TouchableOpacity 
                                key={"class-" + day_name} 
                                style={styles.modalOption}
                                onPress={() => {
                                    setDay(day_name);
                                    setModalVisible(false);
                                }}
                            >
                                <Text style={styles.modalOptionText}>{day_name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </Modal>

            <View style={styles.card}>
                <Text style={styles.title}>Add New Schedule</Text>
                <Text style={styles.subtitle}>For Class {class_no}</Text>

                <TextInput 
                    value={name} 
                    onChangeText={setName} 
                    placeholder="Subject Name (e.g., Math)" 
                    style={styles.input} 
                    placeholderTextColor="#999"
                />
                
                <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.input}>
                    <Text style={day ? styles.inputText : styles.placeholderText}>
                        {day || "Select a day"}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setOpen(true)} style={styles.timeButton}>
                    <Text style={styles.timeButtonText}>
                        Select Time: {time.toLocaleTimeString("en-GB").slice(0, 5)}
                    </Text>
                </TouchableOpacity>

                <DatePicker
                    modal
                    open={open}
                    mode="time"
                    date={time}
                    onConfirm={(selectedTime) => {
                        setOpen(false);
                        setTime(selectedTime);
                    }}
                    onCancel={() => {
                        setOpen(false);
                    }}
                />

                {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

                <TouchableOpacity onPress={handleAdd} style={styles.button}>
                    <Text style={styles.buttonText}>Add to Schedule</Text>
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
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 20,
        justifyContent: 'center',
    },
    inputText: {
        color: '#333',
        fontSize: 16,
    },
    placeholderText: {
        color: '#999',
        fontSize: 16,
    },
    timeButton: {
        backgroundColor: '#e7f3f7',
        borderRadius: 8,
        padding: 15,
        alignItems: 'center',
        marginBottom: 20,
    },
    timeButtonText: {
        color: '#0b89b2',
        fontSize: 16,
        fontWeight: '600',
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
    },
    modalBackdrop: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        width: '80%',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
        color: '#333',
    },
    modalOption: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    modalOptionText: {
        textAlign: 'center',
        fontSize: 16,
        color: '#0b89b2',
    },
});
