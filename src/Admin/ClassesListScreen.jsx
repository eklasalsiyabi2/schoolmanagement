import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native'
import React, { useCallback } from 'react'
import { supabase } from '../Database';
import { useFocusEffect } from '@react-navigation/native';
import CustomHeader from '../CustomHeader';

export default function ClassesListScreen({ navigation }) {
  const [lists, setLists] = React.useState(null);
  const [updated, setUpdate] = React.useState(null);

  useFocusEffect(
      useCallback(() => {
          loadData();
      }, [updated])
  );
  
  React.useEffect(() => {
    // headerRight moved into CustomHeader
  }, []);

  const headerRight = (
    <TouchableOpacity onPress={() => navigation.navigate("New Class")} style={styles.btn}>
      <Text style={styles.btnText}>New</Text>
    </TouchableOpacity>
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
      .from('classes')
      .select('*')
      .order("id", { ascending: false });

    setLists(events);
  }

  const handleDelete = async (event_id) => {
    Alert.alert("Delete Class", "Are you sure?", [
      {
        text: "Ok",
        onPress: async () => {
          try {
            let { error } = await supabase
              .from('classes')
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
    <View style={styles.itemContainer}>
        <Text style={styles.itemTitle}>Class: {item.name}</Text>
        <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
            <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <CustomHeader navigation={navigation} rightComponent={headerRight} />
        {lists && lists.length > 0 ? (
            <FlatList
                data={lists}
                renderItem={renderItem}
                keyExtractor={(item) => "class-" + item.id}
                contentContainerStyle={styles.listContentContainer}
            />
        ) : (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No classes found.</Text>
                <Text style={styles.emptySubText}>Click 'New' in the top right to add a class.</Text>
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
    itemContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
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
    itemTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    deleteButton: {
        backgroundColor: '#e74c3c',
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    deleteButtonText: {
        color: '#fff',
        fontSize: 14,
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
    },
    emptySubText: {
        fontSize: 14,
        color: '#777',
        marginTop: 10,
        textAlign: 'center',
    },
    btn: { // Header button style
        paddingHorizontal: 15,
        paddingVertical: 7,
        backgroundColor: '#0b89b2',
        borderRadius: 8,
        marginRight: 5,
    },
    btnText: { // Header button text style
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
});
