import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { elevation } from "../common/styles";

export default function CatagoryItem({ name, imageUrl, handlePress }) {
    return (
        <TouchableOpacity onPress={handlePress}>
            <View style={[styles.container, styles.elevation]}>
                <Image source={imageUrl} style={styles.image} />
                <Text style={styles.header}>{name}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        width: 150,
        height: 50,
        borderRadius: 20,
        marginVertical: 15,
        marginLeft: 5,
        marginBottom: 10,
        backgroundColor: "white",
        padding: 10,
        alignItems: "center",
    },
    elevation,
    header: {
        fontWeight: "bold",
        color: '#632715',
    },
    image: {
        height: 35,
        width: 35,
        marginRight: 5,
    }

});