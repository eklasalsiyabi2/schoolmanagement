import * as React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { supabase } from '../Database';

export default function HomeScreen({ navigation }) {
  const [data, setData] = React.useState(null);
  const [studentsData, setStudentsData] = React.useState(null);
  const [events, setEvents] = React.useState(null);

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
    loadStudentsList(user_id);
  }

  const loadStudentsList = async (user_id) => {
    let { data: students, error } = await supabase
      .from('students')
      .select('*')
      .eq("parent_id", user_id);

    setStudentsData(students);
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
  
  return (<ScrollView style={styles.container}>
    <View style={styles.header}>
      <View>
        {data && <Text style={styles.greeting}>Hello, {data.name}!</Text>}
        <Text style={styles.welcome}>Welcome back</Text>
      </View>
      <TouchableOpacity onPress={handleSignOut}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>

    <Text style={styles.sectionTitle}>Your Children</Text>
    {studentsData && studentsData.map(item => <TouchableOpacity key={"student-" + item.id} style={styles.card} onPress={() => navigation.navigate("Student", { student_id: item.id, class_no: item.class })}>
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardSubtitle}>Class: {item.class}</Text>
    </TouchableOpacity>)}

    {data && <TouchableOpacity onPress={() => navigation.navigate("New Feedback", { parent_id: data.user_id, parent_name: data.name })} style={styles.feedbackButton}>
      <Text style={styles.feedbackButtonText}>Send Your Feedback</Text>
    </TouchableOpacity>}

    <Text style={styles.sectionTitle}>Recent Events</Text>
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

      <View style={{ paddingBottom: 50 }} />
  </ScrollView>);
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
    marginTop: 15,
    fontSize: 18,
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
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  feedbackButton: {
    backgroundColor: '#0b89b2',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginVertical: 20,
  },
  feedbackButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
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
