import { StyleSheet, Text, View, Image, } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import card from '../../assets/images/Loyalty1.png'



const Stamps = () => {

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.logoContainer}>
                <Text style={styles.title}>Stamps</Text>
            </View>

            <Text style={styles.text}>Collect stamps by ordering drinks.</Text>
            <Text style={styles.text}>10th drink free of charge!</Text>

            <View style={styles.imageContainer}>
                <Image source={card} style={styles.loyalty} resizeMode="contain" />
            </View>

        </SafeAreaView>
    )
}

export default Stamps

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
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#632715',
    },
     logoContainer: {
        alignItems: 'center',
        marginBottom: 20,
     },
    imageContainer: {
        alignItems: 'center',
        paddingTop: 50,
        marginBottom: 20,

    },
    loyalty: {
        width: '80%',
        maxWidth: 250,
        height: undefined,
        aspectRatio: 1,
        marginBottom: 10,
        alignSelf: 'center',
    },

})