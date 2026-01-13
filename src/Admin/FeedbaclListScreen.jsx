import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native'
import React, { useCallback } from 'react'
import { supabase } from '../Database';
import { useFocusEffect } from '@react-navigation/native';
import CustomHeader from '../CustomHeader';

export default function FeedbaclListScreen({ navigation }) {
  const [lists, setLists] = React.useState(null);
  const [updated, setUpdate] = React.useState(null);

  useFocusEffect(
      useCallback(() => {
          loadData();
      }, [updated])
  );
  
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      e.preventDefault();

      navigation.navigate('Adminstrator');
    });

    return unsubscribe;
  }, [navigation]);

  const loadData = async () => {
    let { data: events, error } = await supabase
      .from('feedback')
      .select('*')
      .order("id", { ascending: false });

    setLists(events);
  }

  const handleDelete = async (event_id) => {
    Alert.alert("Delete Feedback", "Are you sure?", [
      {
        text: "Ok",
        onPress: async () => {
          try {
            let { error } = await supabase
              .from('feedback')
              .delete()
              .eq("id", event_id);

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

  const renderItem = ({ item }) => (
    <View style={styles.card}>
        <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardDate}>{new Date(item.created_at).toLocaleString()}</Text>
        </View>
        <Text style={styles.cardContent}>{item.feedback_content}</Text>
        <View style={styles.cardActions}>
            <TouchableOpacity style={[styles.actionButton, styles.viewStudentsButton]} onPress={() => navigation.navigate("Students List", { parent_id: item.parent_id, parent_name: item.name })}>
                <Text style={styles.actionButtonText}>View Students</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={() => handleDelete(item.id)}>
                <Text style={styles.actionButtonText}>Delete</Text>
            </TouchableOpacity>
        </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <CustomHeader navigation={navigation} />
        {lists && lists.length > 0 ? (
            <FlatList
                data={lists}
                renderItem={renderItem}
                keyExtractor={(item) => "feedback-" + item.id}
                contentContainerStyle={styles.listContentContainer}
            />
        ) : (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No feedback received yet.</Text>
            </View>
        )}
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
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    cardHeader: {
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        paddingBottom: 10,
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#333',
    },
    cardDate: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
    },
    cardContent: {
        fontSize: 15,
        color: '#555',
        lineHeight: 22,
        marginBottom: 15,
    },
    cardActions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 5,
    },
    actionButton: {
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 15,
        marginLeft: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    viewStudentsButton: {
        backgroundColor: '#3498db',
    },
    deleteButton: {
        backgroundColor: '#e74c3c',
    },
    actionButtonText: {
        color: '#fff',
        fontSize: 13,
        fontWeight: 'bold',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#555',
        textAlign: 'center',
    },
});
