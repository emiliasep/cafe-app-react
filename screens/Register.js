import { StyleSheet, Text, View, KeyboardAvoidingView, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import { registerUser } from '../firebase';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');

  const navigation = useNavigation();

  const handleSignUp = async () => {
    // Basic validation
    if (!email || !password || !passwordRepeat) {
      Alert.alert('Error', 'Please fill out all fields.');
      return;
    }

    if (password !== passwordRepeat) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }
    if (password.length < 6) {
    Alert.alert('Error', 'Password must be at least 6 characters long.');
    return;
  }

    // Try to register with Firebase
    const success = await registerUser(email, password);
    if (success) {
      Alert.alert('Success', 'Account created successfully!');
      navigation.replace('MainTabs'); 
    } else {
      Alert.alert('Error', 'Could not create account. Try again.');
    }
  };


  const handleLogin = () => {
    // Add real auth logic here later
    navigation.replace('MainTabs');
  };


  return (
    <KeyboardAvoidingView
      style={styles.container}
    >

      <View style={styles.logoContainer}>
        <Text style={styles.title}>Create an Account</Text>
      </View>

      <View style={styles.inputContainer}>

        <TextInput
          placeholder='Email'
          value={email}
          onChangeText={text => setEmail(text)}
          style={styles.input}
        />
        <TextInput
          placeholder='Password'
          value={password}
          onChangeText={text => setPassword(text)}
          style={styles.input}
          secureTextEntry
        />
        <TextInput
          placeholder='Repeat Password'
          value={passwordRepeat}
          onChangeText={text => setPasswordRepeat(text)}
          style={styles.input}
          secureTextEntry
        />
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleSignUp} style={styles.button}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <Text style={styles.text}>Already have an account?</Text>

        <TouchableOpacity onPress={handleLogin} style={[styles.button, styles.buttonOutline]}>
          <Text style={styles.buttonOutlineText}>Login</Text>
        </TouchableOpacity>
      </View>

    </KeyboardAvoidingView>
  )
}

export default Register

const styles = StyleSheet.create({
 container: {
    backgroundColor: 'white',
    flex: 1,
    alignItems: 'center',
    paddingTop: 50,
  },
  text: {
    color: 'gray',
    fontSize: 14,
    padding: 7,

  },
  inputContainer: {
    width: '80%'
  },
  input: {
    backgroundColor: 'white',
    borderColor: '#c6c4c4',
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#632715',
  },
  buttonContainer: {
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  button: {
    backgroundColor: '#0782F9',
    width: '100%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonOutline: {
    backgroundColor: 'white',
    marginTop: 5,
    borderColor: '#0782F9',
    borderWidth: 2,
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
  buttonOutlineText: {
    color: '#0782F9',
    fontWeight: '700',
    fontSize: 16,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 50,
  },
})