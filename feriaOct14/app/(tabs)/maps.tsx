import React from 'react';
import { View, StyleSheet } from 'react-native';
import MapView from 'react-native-maps';
import SearchBar from '../../src/components/SearchBar';

const MapsScreen = () => {
    return (
        <View style={styles.container}>
            <MapView style={styles.map} />
            <SearchBar />
        </View>
    );
}



const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    },
});

export default MapsScreen;