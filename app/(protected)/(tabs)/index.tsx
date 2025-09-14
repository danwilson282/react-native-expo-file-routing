
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
function randomIndex(size: number) {
  return Math.floor(Math.random() * size)
}
export default function Home() {
  
  const router = useRouter();
  const { isLoggedIn, setIsLoggedIn } = useAuth();
  function onPressHandler() {
    const randomId = randomIndex(100)
    router.navigate(`/dynamic/${randomId}`);
  }
  function onLogoutHandler() {
    
    setIsLoggedIn(false);
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Go to a dynamic route</Text>
      <Text style={styles.description}>
        Generate random number between 0 and 100
      </Text>
      <Pressable accessibilityRole="button" style={styles.button} onPress={onPressHandler}>
        <Text style={styles.buttonText}>Random Number (Using router.navigate)</Text>
      </Pressable>
      <Link href="/faq" asChild>
        <Pressable accessibilityRole="button" style={styles.button}>
          <Text style={styles.buttonText}>Go to FAQ (using Link)</Text>
        </Pressable>
      </Link>
      <Pressable accessibilityRole="button" style={styles.button} onPress={onLogoutHandler}>
        <Text style={styles.buttonText}>Log out</Text>
      </Pressable>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#555',
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 12,

  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});