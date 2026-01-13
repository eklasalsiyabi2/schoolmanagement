import React from 'react';
import { View, StyleSheet, TextInput, TouchableOpacity, Text, Image, KeyboardAvoidingView, Platform, ScrollView, ToastAndroid } from 'react-native';
import { supabase } from './Database';

export default function SignInScreen({ navigation }) {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const [errorMessage, setErrorMessage] = React.useState(null);

    const handleSignin = async () => {
        setErrorMessage(null);
        setLoading(true);

        if (email.trim() === '' || password.trim() === '') {
            setErrorMessage('Please enter your email and password.');
            setLoading(false);
            return;
        }

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password: password.trim(),
            });
    
            setLoading(false); 
            
            if(data){
                const {data: userData, error: userError} = await supabase
                    .from('users')
                    .select('*')
                    .eq("user_id", data.user.id)
                    .single();
            
                if (userData) {
                    ToastAndroid.showWithGravityAndOffset(
                        'Login Successful!',
                        ToastAndroid.SHORT,
                        ToastAndroid.BOTTOM,
                        25,
                        50,
                    );

                    if(userData.user_type == 'admin'){
                        navigation.navigate("Adminstrator");
                    } else if(userData.user_type == 'teacher'){
                        navigation.navigate("Teacher");
                    } else if(userData.user_type == 'parent'){
                        navigation.navigate("Home");
                    } else {
                        setErrorMessage('Something went wrong. Please try again.');
                    }
                    
                }
                
                if(userError){
                    setErrorMessage('Invalid email or password. Please try again.');
                }
            }
    
            if (error) {
                setErrorMessage('Invalid email or password. Please try again.');
            }
        } catch (error) {
            setErrorMessage('Invalid email or password. Please try again.');
        }
    };

    return (
        <KeyboardAvoidingView 
            style={{ flex: 1 }} 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <ScrollView contentContainerStyle={styles.container}>
                <Image source={require('./logo.png')} style={styles.logo} />
                <Text style={styles.title}>Welcome Back</Text>
                <Text style={styles.subtitle}>Sign in to continue</Text>

                <View style={styles.inputContainer}>
                    <TextInput
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Email Address"
                        placeholderTextColor="#999"
                        autoCapitalize="none"
                        keyboardType="email-address"
                        style={styles.input}
                    />
                    <TextInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Password"
                        placeholderTextColor="#999"
                        secureTextEntry
                        style={styles.input}
                    />
                </View>

                {errorMessage && <Text style={styles.errorMessage}>{errorMessage}</Text>}

                <TouchableOpacity onPress={handleSignin} style={styles.button} disabled={loading}>
                    <Text style={styles.buttonText}>{loading ? 'Signing In...' : 'Sign In'}</Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f0f2f5'
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
        marginBottom: 30,
        borderRadius: 15,
        borderRadius: 45
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 40,
    },
    inputContainer: {
        width: '100%',
    },
    input: {
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        fontSize: 16,
        marginBottom: 15,
        color: '#333',
    },
    button: {
        width: '100%',
        padding: 15,
        marginTop: 20,
        backgroundColor: '#0b89b2',
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    errorMessage: {
        color: '#c0392b',
        padding: 10,
        backgroundColor: '#fbe9e7',
        borderRadius: 8,
        textAlign: 'center',
        fontWeight: '500',
        width: '100%',
    },
});
