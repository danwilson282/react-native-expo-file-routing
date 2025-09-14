// app/_layout.tsx
import { Tabs } from 'expo-router';

export default function RootTabNavigator() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen 
        name="index" 
        options={{ tabBarLabel: 'Home' }} 
      />
      <Tabs.Screen 
        name="faq" 
        options={{ tabBarLabel: 'Q&A' }} 
      />
    </Tabs>
  );
}
