import { StyleSheet, Text, View, Image, KeyboardAvoidingView, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import logo from '../assets/images/CafeRose.png';
import Header from '../src/components/Header';
import { loginUser } from '../firebase';

const LoginScreen = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigation = useNavigation();

  
  const handleLogin = async () => {
    const success = await loginUser(email, password);
        if(success) {
          navigation.replace('MainTabs');
        
        } else {
          alert('Error logging in with your credentials');
        }
    }


  const handleSignUp = () => {
    navigation.navigate('Register');;
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
    >

      <View style={styles.logoContainer}>
        <Image source={logo} style={styles.logo} resizeMode="contain" />
        <Header />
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
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleLogin} style={styles.button}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.text}>Don't have an account?</Text>

        <TouchableOpacity onPress={handleSignUp} style={[styles.button, styles.buttonOutline]}>
          <Text style={styles.buttonOutlineText}>Register</Text>

        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

export default LoginScreen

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
  buttonContainer: {
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  button: {
    backgroundColor: '#0782F9',
    width: '100%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
 buttonOutline: {
    backgroundColor: 'white',
    marginTop: 5,
    borderColor: '#0782F9',
    borderWidth: 2,
  },
  buttonOutlineText: {
    color: '#0782F9',
    fontWeight: '700',
    fontSize: 16,
  },
  logoContainer: {
    marginTop: 30,
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    width: '80%',
    maxWidth: 250,
    height: undefined,
    aspectRatio: 1,
    marginBottom: 10,
    alignSelf: 'center',
  },
})