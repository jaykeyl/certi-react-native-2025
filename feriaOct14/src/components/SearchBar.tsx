import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

const SearchBar = () => {
  const [value, setValue] = useState('');

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar..."
        value={value}
        onChangeText={setValue}
        style={styles.input}
        placeholderTextColor="#888"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  input: {
    height: 40,
    fontSize: 16,
  },
});

export default SearchBar;