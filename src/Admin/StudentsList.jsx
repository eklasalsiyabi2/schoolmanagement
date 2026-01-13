import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import { supabase } from '../Database';
import CustomHeader from '../CustomHeader';

export default function StudentsList({ navigation, route }) {
    const [lists, setLists] = React.useState(null);
    const [updated, setUpdate] = React.useState(null);
    const { parent_id, parent_name } = route.params;

    React.useEffect(() => {
        loadData();
    }, [updated]);

    React.useEffect(() => {
        // header handled via CustomHeader inside the render
    }, []);

    const headerRight = (
        <TouchableOpacity onPress={() => navigation.navigate("New Student", { parent_id: parent_id, parent_name: parent_name })} style={styles.btn}>
            <Text style={styles.btnText}>New</Text>
        </TouchableOpacity>
    );
    
    const loadData = async () => {
        let { data: parents, error } = await supabase
            .from('students')
            .select('*')
            .eq("parent_id", parent_id)
            .order("id", { ascending: false});
        
        setLists(parents);
    }

    const handleDelete = async(user_id) => {
        Alert.alert("Delete Student", "Are you sure?", [
            {
                text: "Ok",
                onPress: async () => {
                    try {
                        let { error } = await supabase
                            .from('students')
                            .delete()
                            .eq("id", user_id);
                        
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
        ])
        
    }

    return (
        <View style={styles.container}>
            <CustomHeader navigation={navigation} rightComponent={headerRight} />
            <FlatList
                data={lists}
                renderItem={({ item }) => (
                    <View style={styles.itemContainer}>
                        <View style={styles.itemDetails}>
                            <Text style={styles.itemTitle}>{item.name}</Text>
                            <Text style={styles.itemSubtitle}>Class: {item.class}</Text>
                            <Text style={styles.itemSubtitle}>Gender: {item.gender}</Text>
                            <Text style={styles.itemSubtitle}>Join Date: {item.join_date}</Text>
                        </View>
                        <View style={styles.itemActions}>
                            <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={() => handleDelete(item.id)}>
                                <Text style={styles.actionButtonText}>Delete</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                keyExtractor={(item) => "student-" + item.id}
                contentContainerStyle={styles.listContentContainer}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    listContentContainer: {
        padding: 15,
    },
    itemContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    itemDetails: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    itemSubtitle: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    itemActions: {
        flexDirection: 'column',
        justifyContent: 'space-around',
    },
    actionButton: {
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 8,
        marginVertical: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    editButton: {
        backgroundColor: '#3498db',
    },
    deleteButton: {
        backgroundColor: '#e74c3c',
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    btn: { // Style for the header button
        paddingHorizontal: 15,
        paddingVertical: 7,
        backgroundColor: '#0b89b2',
        borderRadius: 8,
        marginRight: 5,
    },
    btnText: { // Style for the header button text
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
