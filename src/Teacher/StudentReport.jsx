import { View, Text, ScrollView, StyleSheet, ActivityIndicator, TouchableOpacity, Alert } from 'react-native'
import React, { useCallback } from 'react'
import { supabase } from '../Database';
import { useFocusEffect } from '@react-navigation/native';
import CustomHeader from '../CustomHeader';

export default function StudentReport({ route, navigation }) {
    const [data, setData] = React.useState(null);
    const [reportData, setReportData] = React.useState(null);
    const [updated, setUpdate] = React.useState(true);
    const [loading, setLoading] = React.useState(true);
    const { student_id, class_no } = route.params;

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [updated])
    );

    const loadData = async () => {
        if (student_id) {
            let { data: grades, error } = await supabase
                .from('grades')
                .select('*')
                .eq("student_id", student_id)
                .eq("class", class_no)

            setData(grades);
        }
        setLoading(false);
        loadReportData();
    }

    const loadReportData = async () => {
        let { data: report_list, error } = await supabase
            .from('students_reports')
            .select('*')
            .eq("student_id", student_id)
            .eq("class", class_no)

        setReportData(report_list);
    }

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const handleDeleteGrade = async (item_id) => {
        Alert.alert("Delete Student Grade", "Are you sure?", [
            {
                text: "Ok",
                onPress: async () => {
                    try {
                        let { error } = await supabase
                            .from('grades')
                            .delete()
                            .eq("id", item_id);

                        setUpdate(Date.now());
                    } catch (error) {
                        Alert.alert("Delete", "Something went wrong...");
                    }
                },
            },
            {
                text: 'Cancel',
                style: 'cancel',
            }
        ]);
    }


    const handleDeleteReport = async (item_id) => {
        Alert.alert("Delete Report", "Are you sure?", [
            {
                text: "Ok",
                onPress: async () => {
                    try {
                        let { error } = await supabase
                            .from('students_reports')
                            .delete()
                            .eq("id", item_id);

                        setUpdate(Date.now());
                    } catch (error) {
                        Alert.alert("Delete", "Something went wrong...");
                    }
                },
            },
            {
                text: 'Cancel',
                style: 'cancel',
            }
        ]);
    }

    return (
        <ScrollView style={styles.container}>
            <CustomHeader navigation={navigation} />
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Grades</Text>
                <TouchableOpacity onPress={() => navigation.navigate("New Grade", { student_id: student_id, class_no: class_no })} style={styles.addButton}>
                    <Text style={styles.addButtonText}>Add New</Text>
                </TouchableOpacity>
            </View>
            {data && data.length > 0 ? data.map(item => (
                <View key={"item-" + item.id} style={styles.card}>
                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>Class: {item.class}</Text>
                        <Text style={styles.gradeText}>Grade: {item.grade}</Text>
                        {item.note && <Text style={styles.cardSubtitle}>Note: {item.note}</Text>}
                    </View>
                    <TouchableOpacity onPress={() => handleDeleteGrade(item.id)} style={styles.deleteButton}>
                        <Text style={styles.deleteButtonText}>Delete</Text>
                    </TouchableOpacity>
                </View>
            )) : <Text style={styles.emptyText}>No grades available.</Text>}

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Reports</Text>
                <TouchableOpacity onPress={() => navigation.navigate("New Report", { student_id: student_id, class_no: class_no })} style={styles.addButton}>
                    <Text style={styles.addButtonText}>Add New</Text>
                </TouchableOpacity>
            </View>
            {reportData && reportData.length > 0 ? reportData.map(item => (
                <View key={"reports-" + item.id} style={styles.card}>
                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>{item.title}</Text>
                        <Text style={styles.dateText}>{new Date(item.created_at).toLocaleDateString("en-GB")}</Text>
                        <Text style={styles.cardSubtitle}>{item.report_content}</Text>
                    </View>
                    <TouchableOpacity onPress={() => handleDeleteReport(item.id)} style={styles.deleteButton}>
                        <Text style={styles.deleteButtonText}>Delete</Text>
                    </TouchableOpacity>
                </View>
            )) : <Text style={styles.emptyText}>No reports available.</Text>}
            
            <View style={{ paddingBottom: 30 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
        paddingHorizontal: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f2f5',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 25,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    addButton: {
        backgroundColor: '#0b89b2',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 10,
    },
    addButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    cardContent: {
        marginBottom: 15,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    gradeText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#0b89b2',
        marginTop: 8,
    },
    cardSubtitle: {
        fontSize: 16,
        color: '#666',
        marginTop: 8,
        lineHeight: 24,
    },
    dateText: {
        fontSize: 14,
        color: '#888',
        marginTop: 5,
        marginBottom: 10,
    },
    deleteButton: {
        alignSelf: 'flex-end',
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
    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginVertical: 20,
    },
});
