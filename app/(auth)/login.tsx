
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const router = useRouter();
  const { isLoggedIn, setIsLoggedIn } = useAuth();
  function onPressHandler() {
    setIsLoggedIn(true)
  }
  useEffect(() => {
    if (isLoggedIn) {
      // Wait until after isLoggedIn becomes true
      router.replace('/(protected)');
    }
  }, [isLoggedIn]);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Pressable accessibilityRole="button" style={styles.button} onPress={onPressHandler}>
        <Text style={styles.buttonText}>Login</Text>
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