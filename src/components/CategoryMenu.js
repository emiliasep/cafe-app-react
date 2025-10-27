
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CategoryMenu({ category, items }) {
  if (!category) return null; 

  return (
    <View style={styles.menuContainer}>
      <Text style={styles.menuHeader}>{category}</Text>
      {items && items.length > 0 ? (
        items.map((item, index) => (
          <View key={index} style={styles.menuRow}>
            <Text style={styles.menuItem}>{item.name}</Text>
            <Text style={styles.menuPrice}>€{item.price.toFixed(2)}</Text>
          </View>
        ))
      ) : (
        <Text style={styles.menuItem}>No items available.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    backgroundColor: 'white',
    padding: 15,
    marginTop: 10,
    width: 400,
    
  },
  menuHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 30,
    marginBottom: 20,
    color: '#632715'
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
    marginLeft: 30,
    marginRight: 30,
  },
  menuItem: {
    fontSize: 16,
    marginVertical: 4,
    marginLeft: 3,
  },
  menuPrice: {
    fontSize: 16,
    marginVertical: 4,
    color: 'gray',
  },
});
