import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Link, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const broken: number = 'text';
export default function HomeScreen() {
  const [likes, setLikes] = useState(0);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, World!</Text>
      <Text style={styles.name}>Dilnaz Aben</Text>

      <Text style={styles.likes}>Likes: {likes}</Text>
      <Pressable onPress={() => setLikes(likes + 1)} style={styles.button}>
        <Text style={styles.buttonText}>Like</Text>
      </Pressable>

      <Link href="/events" asChild>
        <Pressable style={styles.eventsButton}>
          <Text style={styles.buttonText}>Events</Text>
        </Pressable>
      </Link>

      <Pressable onPress={() => router.push('/account')} style={styles.accountButton}>
        <Text style={styles.buttonText}>Account</Text>
      </Pressable>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    marginTop: 8,
  },
  likes: {
    fontSize: 20,
    marginTop: 32,
  },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    marginTop: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    backgroundColor: '#2563eb',
  },
  eventsButton: {
    minHeight: 44,
    justifyContent: 'center',
    marginTop: 24,
    paddingHorizontal: 32,
    borderRadius: 8,
    backgroundColor: '#16a34a',
  },
  accountButton: {
    minHeight: 44,
    justifyContent: 'center',
    marginTop: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    backgroundColor: '#7c3aed',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});