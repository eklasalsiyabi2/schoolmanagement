import * as React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { supabase } from '../Database';

export default function HomeScreen({ navigation }) {
  const [data, setData] = React.useState(null);

  React.useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        loadUserData(session.user.id);
      })
      .catch(error => {
        //console.log(error);
      });
  }, []);

  const loadUserData = async (user_id) => {
    let { data: userData, error } = await supabase
      .from('users')
      .select('*')
      .eq("user_id", user_id)

    setData(userData[0]);
  }

  const handleSignOut = async () => {
    let { error } = await supabase.auth.signOut();

    navigation.navigate("SignIn");
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          {data && <Text style={styles.greeting}>Hello, {data.name}!</Text>}
          <Text style={styles.welcome}>Admin Dashboard</Text>
        </View>
        <TouchableOpacity onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Parents List")}>
            <Text style={styles.cardTitle}>Parents List</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Teachers List")}>
            <Text style={styles.cardTitle}>Teachers List</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Events List")}>
            <Text style={styles.cardTitle}>Events List</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Classes List")}>
            <Text style={styles.cardTitle}>Classes List</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Feedback List")}>
            <Text style={styles.cardTitle}>Feedback List</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    marginTop: 40,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  welcome: {
    fontSize: 16,
    color: '#666',
  },
  signOutText: {
    fontSize: 16,
    color: '#0b89b2',
    fontWeight: '500',
  },
  menuContainer: {
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 25,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});
