import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { supabase } from '../Database';
import CustomHeader from '../CustomHeader';

export default function ScheduleScreen({ navigation, route }) {
    const [data, setData] = React.useState([]);
    const [shadowData, setShadowData] = React.useState(null);
    const [day, setDay] = React.useState("Sunday");
    const [loading, setLoading] = React.useState(true);
    const { class_no } = route.params;
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

    React.useEffect(() => {
        loadData();
    }, [class_no]);

    React.useEffect(() => {
        if (shadowData) {
            const tmpArr = shadowData.filter(item => item.day === day);
            setData(tmpArr);
        }
    }, [day, shadowData]);

    const loadData = async () => {
        setLoading(true);
        if (class_no) {
            let { data: schedule, error } = await supabase
                .from('schedule')
                .select('*')
                .eq("class_name", class_no);

            if (schedule) {
                setShadowData(schedule);
                const initialData = schedule.filter(item => item.day === "Sunday");
                setData(initialData);
            }
        }
        setLoading(false);
    }

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0b89b2" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <CustomHeader navigation={navigation} />
            <Text style={styles.title}>Class {class_no} Schedule</Text>
            <View style={styles.daySelector}>
                {days.map(day_name => (
                    <TouchableOpacity 
                        key={day_name} 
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
                        <Text style={styles.cardTitle}>{item.name}</Text>
                        <Text style={styles.cardSubtitle}>{item.time}</Text>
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
    title: {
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
        color: '#0b89b2',
        fontWeight: '500',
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
});
