import { StyleSheet, Text, View, KeyboardAvoidingView, FlatList, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import HeaderHome from '../src/components/HeaderHome'
import CategoryItem from '../src/components/CategoryItem'
import CategoryMenu from '../src/components/CategoryMenu';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';



const HomeScreen = () => {

  const navigation = useNavigation();

  const [selectedCategory, setSelectedCategory] = useState('Hot Drinks');

  const commonCategories = [
    {
      name: "Hot Drinks",
      imageUrl: require("../assets/images/coffee.png")
    },
    {
      name: "Cold Drinks",
      imageUrl: require("../assets/images/cold.png")
    },
    {
      name: "Bakery",
      imageUrl: require("../assets/images/food.png")
    },
    {
      name: "Foods",
      imageUrl: require("../assets/images/bread.png")
    },
  ]

  const menuItems = {
    'Hot Drinks': [
      { name: 'Espresso', price: 2.5 },
      { name: 'Cappuccino', price: 3.0 },
      { name: 'Latte', price: 3.5 },
      { name: 'Flat White', price: 3.2 },
      { name: 'Americano', price: 3.0 },
      { name: 'Hot Chocolate', price: 3.0 },
      { name: 'Tea', price: 2.0 },
    ],
    'Cold Drinks': [
      { name: 'Iced Coffee', price: 3.5 },
      { name: 'Iced Latte', price: 3.5 },
      { name: 'Iced Tea', price: 3.0 },
      { name: 'Lemonade', price: 2.8 },
      { name: 'Fresh Juice', price: 4.0 },
      { name: 'Smoothie', price: 4.5 },
    ],
    'Bakery': [
      { name: 'Croissant', price: 2.0 },
      { name: 'Baguette', price: 2.5 },
      { name: 'Bagel', price: 2.2 },
      { name: 'Muffin', price: 2.8 },
      { name: 'Cake', price: 3.5 },
      { name: 'Cookie', price: 3.0 },
    ],
    'Foods': [
      { name: 'Sandwich', price: 5.0 },
      { name: 'Toastie', price: 4.8 },
      { name: 'Filled Baguette', price: 5.0 },
      { name: 'Salad', price: 4.5 },
      { name: 'Pasta', price: 6.0 },
    ],
  };



  return (
    <SafeAreaView style={styles.container}>
      <View>
        <HeaderHome style={styles.header} />
        <FlatList
          data={commonCategories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(category) => category.name}
          contentContainerStyle={{ paddingVertical: 10 }}
          renderItem={({ item }) => (
            <CategoryItem
              name={item.name}
              imageUrl={item.imageUrl}
              isActive={selectedCategory === item.name}
              handlePress={() =>
                setSelectedCategory(item.name)}

            />

          )}
        />
        <CategoryMenu
          category={selectedCategory}
          items={selectedCategory ? menuItems[selectedCategory] : []}
        />
        <View style={styles.buttonContainer}>
          <TouchableOpacity onPress={() => { }} style={[styles.button, styles.buttonOutline]}>
            <Text style={styles.buttonOutlineText}>Order</Text>

          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
    justifyContent: 'flex-start',

  },
  header: {
    marginTop: 40,
  },
  buttonContainer: {
    bottom: 25,
    alignItems: 'center'
  },
  button: {
    backgroundColor: '#632715',
    width: '90%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',

  },
  buttonOutline: {
    backgroundColor: '#fadb74',
    marginTop: 5,
    borderColor: '#91513f',
    borderWidth: 2,
  },
  buttonOutlineText: {
    color: '#632715',
    fontWeight: '700',
    fontSize: 16,
  },

})