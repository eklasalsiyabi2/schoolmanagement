import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import { supabase } from '../Database';
import CustomHeader from '../CustomHeader';

export default function StudentsList({ navigation, route }) {
  const [lists, setLists] = React.useState(null);
  const [updated, setUpdate] = React.useState(null);
  const { class_no } = route.params;

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', (e) => {
      e.preventDefault();

      navigation.navigate('Teacher');
    });

    return unsubscribe;
  }, [navigation]);

  React.useEffect(() => {
    // header handled by CustomHeader inside the screen
  }, []);

  const headerRight = (
    <TouchableOpacity onPress={() => navigation.navigate("Class Schedule", { class_no: class_no })} style={styles.btn}>
      <Text style={styles.btnText}>Schedule</Text>
    </TouchableOpacity>
  );

  React.useEffect(() => {
    loadData();
  }, [updated, navigation]);

  const loadData = async () => {
    let { data: parents, error } = await supabase
      .from('students')
      .select('*')
      .eq("class", class_no)
      .order("id", { ascending: false });

    setLists(parents);
  }

  return (
    <View style={styles.container}>
      <CustomHeader navigation={navigation} rightComponent={headerRight} />
      <FlatList
        data={lists}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate("Student Report", { student_id: item.id, class_no: class_no })}
          >
            <View>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>Class: {item.class}</Text>
              <Text style={styles.cardSubtitle}>Gender: {item.gender}</Text>
              <Text style={styles.cardSubtitle}>Join Date: {item.join_date}</Text>
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => "item-" + item.id}
        contentContainerStyle={styles.listContainer}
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
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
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
});
