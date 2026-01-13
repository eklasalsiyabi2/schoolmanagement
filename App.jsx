import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, Image, Text, View } from 'react-native';

import { supabase } from './src/Database';

import SignInScreen from './src/SignInScreen';

import HomeScreen from './src/Parent/HomeScreen';
import StudentScreen from './src/Parent/StudentScreen';
import ScheduleScreen from './src/Parent/ScheduleScreen';
import NewFeedback from './src/Parent/NewFeedback';

import AdminScreen from './src/Admin/AdminScreen';
import ParentsListScreen from './src/Admin/ParentsListScreen';
import NewParent from './src/Admin/NewParent';
import EditParent from './src/Admin/EditParent';
import StudentsList from './src/Admin/StudentsList';
import NewStudent from './src/Admin/NewStudent';
import TeachersListScreen from './src/Admin/TeachersListScreen';
import NewTeacher from './src/Admin/NewTeacher';
import EditTeacher from './src/Admin/EditTeacher';
import EventsListScreen from './src/Admin/EventsListScreen';
import NewEvent from './src/Admin/NewEvent';
import FeedbaclListScreen from './src/Admin/FeedbaclListScreen';
import ClassesListScreen from './src/Admin/ClassesListScreen';
import NewClass from './src/Admin/NewClass';

import TeacherScreen from './src/Teacher/TeacherScreen';
import ClassStudentsScreen from './src/Teacher/ClassStudentsScreen';
import ClassSchedule from './src/Teacher/ClassSchedule';
import StudentReport from './src/Teacher/StudentReport';
import NewGrade from './src/Teacher/NewGrade';
import NewReport from './src/Teacher/NewReport';
import NewSchedule from './src/Teacher/NewSchedule';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();

function Splash({ navigation }) {
    useEffect(() => {
        const checkAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();

            if (!session) {
                navigation.replace('SignIn');
                return;
            }

            const { data: userData, error } = await supabase
                .from('users')
                .select('user_type')
                .eq('user_id', session.user.id)
                .single();

            if (error || !userData?.user_type) {
                navigation.replace('SignIn');
                return;
            }

            if (userData.user_type === 'admin') {
                navigation.replace('Adminstrator');
            } else if (userData.user_type === 'teacher') {
                navigation.replace('Teacher');
            } else if (userData.user_type === 'parent') {
                navigation.replace('Home');
            } else {
                navigation.replace('SignIn');
            }
        };

        checkAuth();
    }, []);

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
            <Image
                source={require('./src/meo.jpg')}
                style={{ resizeMode: 'contain', width: 100, height: 70, marginBottom: 35 }}
            />
            <Image
                source={require('./src/logo.png')}
                style={{ resizeMode: 'contain', width: 250, height: 150 }}
            />
            <Text style={{ fontSize: 18, color: '#000', fontWeight: 'bold', margin: 25 }}>
                School Management
            </Text>
            <ActivityIndicator size="large" />
        </View>
    );
}

export default function App() {
    return (<SafeAreaProvider>
        <NavigationContainer>
            <SafeAreaView style={{ flex: 1 }}>
                <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">
                    {/* Splash */}
                    <Stack.Screen name="Splash" component={Splash} />
                    {/* Auth */}
                    <Stack.Screen name="SignIn" component={SignInScreen} />

                    {/* Parent */}
                    <Stack.Screen name="Home" component={HomeScreen} />
                    <Stack.Screen name="Student" component={StudentScreen} />
                    <Stack.Screen name="Schedule" component={ScheduleScreen} />
                    <Stack.Screen name="New Feedback" component={NewFeedback} />

                    {/* Admin */}
                    <Stack.Screen name="Adminstrator" component={AdminScreen} />
                    <Stack.Screen name="Parents List" component={ParentsListScreen} />
                    <Stack.Screen name="New Parent" component={NewParent} />
                    <Stack.Screen name="Edit Parent" component={EditParent} />
                    <Stack.Screen name="Students List" component={StudentsList} />
                    <Stack.Screen name="New Student" component={NewStudent} />
                    <Stack.Screen name="Teachers List" component={TeachersListScreen} />
                    <Stack.Screen name="New Teacher" component={NewTeacher} />
                    <Stack.Screen name="Edit Teacher" component={EditTeacher} />
                    <Stack.Screen name="Events List" component={EventsListScreen} />
                    <Stack.Screen name="New Event" component={NewEvent} />
                    <Stack.Screen name="Feedback List" component={FeedbaclListScreen} />
                    <Stack.Screen name="Classes List" component={ClassesListScreen} />
                    <Stack.Screen name="New Class" component={NewClass} />

                    {/* Teacher */}
                    <Stack.Screen name="Teacher" component={TeacherScreen} />
                    <Stack.Screen name="Class Students" component={ClassStudentsScreen} />
                    <Stack.Screen name="Class Schedule" component={ClassSchedule} />
                    <Stack.Screen name="Student Report" component={StudentReport} />
                    <Stack.Screen name="New Grade" component={NewGrade} />
                    <Stack.Screen name="New Report" component={NewReport} />
                    <Stack.Screen name="New Schedule" component={NewSchedule} />
                </Stack.Navigator>
            </SafeAreaView>
        </NavigationContainer>
    </SafeAreaProvider>);
}
