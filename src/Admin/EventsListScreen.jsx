import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Image } from 'react-native'
import React, { useCallback } from 'react'
import { supabase } from '../Database';
import { useFocusEffect } from '@react-navigation/native';
import CustomHeader from '../CustomHeader';

export default function EventsListScreen({ navigation }) {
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

  React.useEffect(() => {
    // headerRight moved into CustomHeader
  }, []);

  const headerRight = (
    <TouchableOpacity onPress={() => navigation.navigate("New Event")} style={styles.btn}>
      <Text style={styles.btnText}>New</Text>
    </TouchableOpacity>
  );

  const loadData = async () => {
    let { data: events, error } = await supabase
      .from('events')
      .select('*')
      .order("id", { ascending: false });

    setLists(events);
  }

  const handleDelete = async (event_id) => {
    Alert.alert("Delete User", "Are you sure?", [
      {
        text: "Ok",
        onPress: async () => {
          try {
            let { error } = await supabase
              .from('events')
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
        <Image
            source={{ uri: 'https://yhszpvbzsfyurcddkcwl.supabase.co/storage/v1/object/public/files/' + item.image }}
            style={styles.cardImage}
        />
        <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDate}>Date: {item.date}</Text>
            <Text style={styles.cardDescription}>{item.content}</Text>
            <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
        </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <CustomHeader navigation={navigation} rightComponent={headerRight} />
        {lists && lists.length > 0 ? (
            <FlatList
                data={lists}
                renderItem={renderItem}
                keyExtractor={(item) => "event-" + item.id}
                contentContainerStyle={styles.listContentContainer}
            />
        ) : (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No events found.</Text>
                <Text style={styles.emptySubText}>Click 'New' in the top right to add an event.</Text>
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
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        overflow: 'hidden', // Ensures the image corners are rounded
    },
    cardImage: {
        width: '100%',
        height: 200,
    },
    cardContent: {
        padding: 15,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    cardDate: {
        fontSize: 13,
        color: '#777',
        marginBottom: 12,
    },
    cardDescription: {
        fontSize: 15,
        color: '#555',
        lineHeight: 22,
    },
    deleteButton: {
        backgroundColor: '#e74c3c',
        borderRadius: 8,
        paddingVertical: 10,
        alignItems: 'center',
        marginTop: 15,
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
