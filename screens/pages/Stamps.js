import { StyleSheet, Text, View, Image, Button } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const loyaltyImages = [
    require('../../assets/images/Loyalty0.png'),
  require('../../assets/images/Loyalty1.png'),
  require('../../assets/images/Loyalty2.png'),
  require('../../assets/images/Loyalty3.png'),
  require('../../assets/images/Loyalty4.png'),
  require('../../assets/images/Loyalty5.png'),
  require('../../assets/images/Loyalty6.png'),
  require('../../assets/images/Loyalty7.png'),
  require('../../assets/images/Loyalty8.png'),
  require('../../assets/images/Loyalty9.png'),
  
];

const Stamps = () => {
  const [orderCount, setOrderCount] = useState(0);

  const handleOrder = () => {
    if (orderCount < 9) {
      setOrderCount(orderCount + 1);
    }
  };

  const handleFreeCoffee = () => {
    alert ('You got 1 Free Coffee!');
    setOrderCount(0);
  };

  const currentCard = loyaltyImages[orderCount];
  const buttonTitle = orderCount < 9 ? 'Make Order' : 'Get Your Free Coffee';
  const buttonAction = orderCount < 9 ? handleOrder : handleFreeCoffee;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.title}>Loyalty Card</Text>
      </View>

      <Text style={styles.text}>Collect stamps by ordering drinks.</Text>
      <Text style={styles.text}>10th drink free of charge!</Text>

      <View style={styles.imageContainer}>
        <Image source={currentCard} style={styles.loyalty} resizeMode="contain" />
      </View>

      <Button title={buttonTitle} onPress={buttonAction} />
      <Text style={styles.text}>Orders made: {orderCount}</Text>
    </SafeAreaView>
  );
};

export default Stamps;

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
});
