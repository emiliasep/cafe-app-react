import { Text, View, StyleSheet } from 'react-native'

export default function Header() {
    return (
        <View>
            <Text style={styles.boldHeader}>Welcome to Cafe Rose!</Text>
            <Text style={styles.lightHeader}>Login to order and collect stamps.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        marginTop: 60,
        marginHorizontal: 25,
    },
    boldHeader: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#632715',
        marginBottom: 10,
    },
    lightHeader: {
        fontSize: 22,
        textAlign: 'center',
        color: '#91513f',
        marginBottom: 10,
    }
});