import { View, Text, ScrollView, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import React from 'react';
import { supabase } from '../Database';
import CustomHeader from '../CustomHeader';

export default function StudentScreen({ route, navigation }) {
    const [data, setData] = React.useState(null);
    const [reportData, setReportData] = React.useState(null);
    const [loading, setLoading] = React.useState(true);
    const { student_id, class_no } = route.params;

    React.useEffect(() => {
        loadData();
    }, [class_no]);

    const headerRight = class_no ? (
        <TouchableOpacity onPress={() => navigation.navigate("Schedule", { class_no: class_no })} style={styles.headerButton}>
            <Text style={styles.headerButtonText}>Schedule</Text>
        </TouchableOpacity>
    ) : null;

    const loadData = async () => {
        if (student_id) {
            let { data: grades, error } = await supabase
                .from('grades')
                .select('*')
                .eq("student_id", student_id);
            setData(grades);
        }
        await loadReportData();
        setLoading(false);
    }

    const loadReportData = async () => {
        if (student_id) {
            let { data: report_list, error } = await supabase
                .from('students_reports')
                .select('*')
                .eq("student_id", student_id)
                .order('created_at', { ascending: false });
            setReportData(report_list);
        }
    }

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#0b89b2" />
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <CustomHeader navigation={navigation} rightComponent={headerRight} />
            <Text style={styles.sectionTitle}>Grades</Text>
            {data && data.length > 0 ? data.map(item => (
                <View key={"item-" + item.id} style={styles.card}>
                    <Text style={styles.cardTitle}>Subject: {item.class}</Text>
                    <Text style={styles.gradeText}>Grade: {item.grade}</Text>
                    {item.note && <Text style={styles.cardSubtitle}>Note: {item.note}</Text>}
                </View>
            )) : <Text style={styles.emptyText}>No grades available yet.</Text>}

            <Text style={styles.sectionTitle}>Reports</Text>
            {reportData && reportData.length > 0 ? reportData.map(item => (
                <View key={"reports-" + item.id} style={styles.card}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.dateText}>{new Date(item.created_at).toLocaleDateString("en-GB")}</Text>
                    <Text style={styles.cardSubtitle}>{item.report_content}</Text>
                </View>
            )) : <Text style={styles.emptyText}>No reports available yet.</Text>}
            <View style={{ paddingBottom: 20 }} />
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
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 25,
        marginBottom: 15,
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
    emptyText: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 30,
    },
    headerButton: {
        marginRight: 10,
        backgroundColor: '#0b89b2',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 10,
    },
    headerButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
