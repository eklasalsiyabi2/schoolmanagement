import React, { useCallback } from 'react'
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, TouchableOpacity, Alert } from 'react-native'
import { supabase } from '../Database';
import { useFocusEffect } from '@react-navigation/native';
import CustomHeader from '../CustomHeader';

export default function ClassSchedule({ navigation, route }) {
    const [data, setData] = React.useState(null);
    const [shadowData, setShadowData] = React.useState(null);
    const [day, setDay] = React.useState("Sunday");
    const [loading, setLoading] = React.useState(true);
    const [updated, setUpdate] = React.useState(true);
    const { class_no } = route.params;
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [class_no, updated])
    );

    React.useEffect(() => {
        // kept for parity with original behavior; headerRight moved into custom header
    }, []);

    const headerRight = (
        <TouchableOpacity onPress={() => navigation.navigate("New Schedule", {class_no: class_no})} style={styles.btn}>
            <Text style={styles.btnHeaderText}>New</Text>
        </TouchableOpacity>
    );

    React.useEffect(() => {
        if (shadowData) {
            const tmpArr = shadowData.filter(item => item.day == day);
            setData(tmpArr);
        }
    }, [day, shadowData]);


    const loadData = async () => {
        if (class_no) {
            let { data: schedule, error } = await supabase
                .from('schedule')
                .select('*')
                .eq("class_name", class_no)

            setShadowData(schedule);
        }
        setLoading(false);
    }

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const handleDelete = async (item_id) => {
        Alert.alert("Delete Schedule Item", "Are you sure you want to delete this item?", [
            {
                text: "Delete",
                onPress: async () => {
                    try {
                        let { error } = await supabase
                            .from('schedule')
                            .delete()
                            .eq("id", item_id);

                        if (!error) {
                            setUpdate(Date.now());
                        } else {
                            Alert.alert("Error", "Something went wrong while deleting.");
                        }
                    } catch (error) {
                        Alert.alert("Error", "Something went wrong...");
                    }
                },
                style: 'destructive'
            },
            {
                text: 'Cancel',
                style: 'cancel',
            }
        ]);
    }

    return (
        <View style={styles.container}>
            <CustomHeader navigation={navigation} rightComponent={headerRight} />
            <Text style={styles.mainTitle}>Class {class_no} Schedule</Text>
            <View style={styles.daySelector}>
                {days.map(day_name => (
                    <TouchableOpacity 
                        key={"week-" + day_name} 
                        style={[styles.dayButton, day === day_name && styles.activeDayButton]} 
                        onPress={() => setDay(day_name)}
                    >
                        <Text style={[styles.dayButtonText, day === day_name && styles.activeDayButtonText]}>{day_name.substring(0, 3)}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView contentContainerStyle={styles.scheduleList}>
                {data && data.length > 0 ? data.map(item => (
                    <View key={"item-" + item.id} style={styles.card}>
                        <View>
                            <Text style={styles.cardTitle}>{item.name}</Text>
                            <Text style={styles.cardSubtitle}>{item.time}</Text>
                        </View>
                        <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
                            <Text style={styles.deleteButtonText}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                )) : (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No classes scheduled for {day}.</Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
        paddingTop: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f2f5',
    },
    mainTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 20,
    },
    daySelector: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: 10,
        marginBottom: 20,
    },
    dayButton: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 20,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    activeDayButton: {
        backgroundColor: '#0b89b2',
        borderColor: '#0b89b2',
    },
    dayButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
    },
    activeDayButtonText: {
        color: '#fff',
    },
    scheduleList: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    cardSubtitle: {
        fontSize: 16,
        color: '#666',
        marginTop: 5,
    },
    deleteButton: {
        backgroundColor: '#fbe9e7',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    deleteButtonText: {
        color: '#c0392b',
        fontWeight: 'bold',
        fontSize: 14,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        fontSize: 16,
        color: '#666',
    },
    btn: {
        marginRight: 10,
        backgroundColor: '#0b89b2',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 10,
    },
    btnHeaderText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
