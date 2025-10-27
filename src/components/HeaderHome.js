import { Text, View, StyleSheet, Image } from 'react-native'
import logo from '../../assets/images/CafeRose.png';

export default function HeaderHome() {
    return (

        <View style={styles.container}>
            <Image source={logo} style={styles.logo} resizeMode="contain" />
            <Text style={styles.boldHeader}>Welcome to Cafe Rose!</Text>
            <Text style={styles.lightHeader}>Look at the menu, Order, and collect stamps.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 10,
        marginHorizontal: 25,
    },
    boldHeader: {
        padding: 10,
        fontSize: 33,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#632715',
    },
    lightHeader: {
        padding: 5,
        fontSize: 18,
        textAlign: 'center',
        color: '#91513f',
    },
    logo: {
        width: '30%',
        maxWidth: 100,
        height: undefined,
        aspectRatio: 1,
        marginBottom: 5,
        alignSelf: 'center',
    },
});