import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native'
import React, { useCallback } from 'react'
import { supabase } from '../Database';
import { useFocusEffect } from '@react-navigation/native';
import CustomHeader from '../CustomHeader';

export default function ParentsListScreen({ navigation }) {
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
    <TouchableOpacity onPress={() => navigation.navigate("New Parent")} style={styles.btn}>
      <Text style={styles.btnText}>New</Text>
    </TouchableOpacity>
  );

  const loadData = async () => {
    let { data: parents, error } = await supabase
      .from('users')
      .select('*')
      .eq("user_type", "parent")
      .order("id", { ascending: false });

    setLists(parents);
  }

  const handleDelete = async (user_id, account_id) => {
    Alert.alert("Delete User", "Are you sure?", [
      {
        text: "Ok",
        onPress: async () => {
          try {
            let { error } = await supabase
              .from('users')
              .delete()
              .eq("id", user_id);

            const { user_error } = await supabase.auth.admin.deleteUser(account_id);

            setUpdate(Date.now());

            console.log(error, user_error);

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
          <View style={styles.card}>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>Email: {item.email}</Text>
              <Text style={styles.cardSubtitle}>Mobile: {item.mobile}</Text>
            </View>
            <View style={styles.buttonGroup}>
              <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("Students List", { parent_id: item.user_id, parent_name: item.name })}>
                <Text style={styles.actionButtonText}>Students</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate("Edit Parent", { parent: item })}>
                <Text style={styles.actionButtonText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.deleteButton]} onPress={() => handleDelete(item.id, item.user_id)}>
                <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        keyExtractor={(item) => "item-" + item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No parents found.</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  listContainer: {
    padding: 20,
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
  cardSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 15,
    marginTop: 5,
  },
  actionButton: {
    marginLeft: 10,
    backgroundColor: '#e7f3f7',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  actionButtonText: {
    color: '#0b89b2',
    fontWeight: 'bold',
    fontSize: 14,
  },
  deleteButton: {
    backgroundColor: '#fbe9e7',
  },
  deleteButtonText: {
    color: '#c0392b',
  },
  btn: {
    marginRight: 10,
    backgroundColor: '#0b89b2',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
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
