import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const TabsLayout = () => {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="maps" options={{ title: 'Maps', tabBarIcon: ({ color, focused, size }) => (
                <Ionicons name={focused ? 'map' : 'map-outline'} size={size} color={color}/>), }} />
            <Tabs.Screen name="stores" options={{ title: 'Stores', tabBarIcon: ({ color, focused, size }) => (
                <Ionicons name={focused ? 'pricetags' : 'pricetags-outline'} size={size} color={color}/>), }} />
        </Tabs>
    );
}

export default TabsLayout;