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
      { name: 'Hot Chocolate', price: 3.0 },
    ],
    'Cold Drinks': [
      { name: 'Iced Coffee', price: 3.5 },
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
    ],
    'Foods': [
      { name: 'Sandwich', price: 5.0 },
      { name: 'Toastie', price: 4.8 },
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

})