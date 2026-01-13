import * as React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { supabase } from '../Database';

export default function TeacherScreen({ navigation }) {
  const [data, setData] = React.useState(null);
  const [lists, setLists] = React.useState(null);
  const [events, setEvents] = React.useState(null);

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      supabase.auth
        .getSession()
        .then(({ data: { session } }) => {
          if (session) {
            loadUserData(session.user.id);
          } else {
            navigation.navigate("SignIn");
          }
        })
        .catch(error => {
          // console.log(error);
          navigation.navigate("SignIn");
        });
    });

    return unsubscribe;
  }, [navigation]);

  const loadUserData = async (user_id) => {
    let { data: userData, error } = await supabase
      .from('users')
      .select('*')
      .eq("user_id", user_id)
      .single();

    if (userData) {
      setData(userData);
      loadData();
    }
  }

  const loadData = async () => {
    let { data: classes, error } = await supabase
      .from('classes')
      .select('*')
      .order("name", { ascending: false });

    setLists(classes);
    loadEventsData();
  }

  const loadEventsData = async () => {
    let { data: events, error } = await supabase
      .from('events')
      .select('*')
      .order("id", { ascending: false})
      .limit(5);

    setEvents(events);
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
          <Text style={styles.welcome}>Welcome to your dashboard</Text>
        </View>
        <TouchableOpacity onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Your Classes</Text>

      {lists && lists.map(item => (
        <TouchableOpacity 
          key={"class-" + item.id} 
          style={styles.card} 
          onPress={() => navigation.navigate("Class Students", { class_no: item.name })}
        >
          <Text style={styles.cardTitle}>Class: {item.name}</Text>
        </TouchableOpacity>
      ))}
      
      <Text style={styles.sectionTitle}>School's Events</Text>

      {events && events.map(item => <View key={"event-" + item.id} style={styles.eventCard}>
        <Image
          source={{ uri: 'https://yhszpvbzsfyurcddkcwl.supabase.co/storage/v1/object/public/files/' + item.image }}
          style={styles.eventImage}
        />
        <View style={styles.eventContent}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardSubtitle}>{item.content}</Text>
        </View>
      </View>)}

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    marginTop: 30,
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 20,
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
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  eventCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  eventImage: {
    width: '100%',
    height: 200,
  },
  eventContent: {
    padding: 15,
  },
});
