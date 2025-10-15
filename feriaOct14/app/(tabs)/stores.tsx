import { View, Text } from 'react-native';
import  SearchBar  from "../../src/components/SearchBar";

const StoresScreen = () =>  {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <SearchBar/>
        </View>
    );
}

export default StoresScreen;