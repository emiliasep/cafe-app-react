import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';


const Contact = () => {

    const navigation = useNavigation();
    
      const handleOut = () => {
        navigation.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  });
};

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.logoContainer}>
                <Text style={styles.title}>Contact Us</Text>
            </View>

            <Text style={styles.textBold}>You can contact us with the following details:</Text>

            <Text style={styles.info}>Email: info@caferose.com</Text>
            <Text style={styles.info}>Phone: 01 345 6789</Text>

            <Text style={styles.info}>Address:
                15 Mainroad
                Your City,
                12345

            </Text>
            
            <View style={styles.buttonContainer}>
                    <TouchableOpacity onPress={handleOut} style={styles.button}>
                      <Text style={styles.buttonText}>Log Out</Text>
                    </TouchableOpacity>
            </View>

        </SafeAreaView>
    )
}

export default Contact

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        flex: 1,
        alignItems: 'center',
        paddingTop: 50,
        justifyContent: 'space-between', 
    },
    text: {
        color: 'black',
        fontSize: 14,
        padding: 7,
        marginTop: 20,
        marginBottom: 20,

    },
     textBold: {
        color: 'black',
        fontWeight: 'bold',
        fontSize: 14,
        padding: 7,
        marginTop: 20,
        marginBottom: 20,

    },
    info: {
        color: 'black',
        fontSize: 14,
        padding: 7,
       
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
        backgroundColor: '#ffbf59ff',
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
    logoContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
})