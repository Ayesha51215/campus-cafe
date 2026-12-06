import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MenuCard from '../components/MenuCard';

const MENU = [
    { id: '1', name: 'Zinger Burger', price: 350, details: 'Crispy chicken with mayo' },
  { id: '2', name: 'Chicken Biryani', price: 300, details: 'Spicy rice with raita' },
  { id: '3', name: 'Chicken Shawarma', price: 250 },
  { id: '4', name: 'Chai + Paratha', price: 120, details: 'Hot doodh pati chai' },
  { id: '5', name: 'Cold Coffee', price: 200 },
];
export default function Index() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

 function handleAddItem(item) {
  setCount(prev => prev + 1);
  setTotal(prev => prev + item.price);
}

  function handleClear() {
    setCount(0);
    setTotal(0);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>CampusCafe</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>

      {MENU.length === 0 ? (
        <Text style={styles.empty}>No items found</Text>
      ) : (
        <FlatList
          data={MENU}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              onPress={() => handleAddItem(item)}
            />
          )}
        />
      )}

      <Text style={styles.summary}>Items: {count}</Text>
      <Text style={styles.summary}>Total: Rs. {total}</Text>

      <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
        <Text style={styles.clearText}>Clear Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF7ED', padding: 16, paddingTop: 50 },
  logo: { fontSize: 32, fontWeight: 'bold' },
  count: { fontSize: 16, color: '#666', marginBottom: 12 },
  empty: { fontSize: 18, textAlign: 'center', marginTop: 40 },
  summary: { fontSize: 18, fontWeight: 'bold', marginTop: 4 },
  clearBtn: { backgroundColor: '#DC2626', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  clearText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});