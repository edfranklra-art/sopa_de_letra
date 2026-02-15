import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={["#ff6a88", "#ffb199"]} style={styles.container}>
      <ThemedView style={styles.inner}>
        <View style={styles.logoBox} />
        <ThemedText type="title" style={styles.title}>Sopa de Letras</ThemedText>
        <ThemedText style={styles.subtitle}>¡Encuentra todas las palabras escondidas en el menor tiempo posible!</ThemedText>

        <TouchableOpacity style={styles.playButton} onPress={() => router.push('/') }>
          <ThemedText style={styles.playText}>¡Jugar!</ThemedText>
        </TouchableOpacity>

        <View style={styles.features}>
          <ThemedText>🎯 Encuentra todas las palabras</ThemedText>
          <ThemedText>⏱️ Compite contra el tiempo</ThemedText>
          <ThemedText>🏆 Mejora tu récord</ThemedText>
        </View>
      </ThemedView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  logoBox: { width: 64, height: 64, backgroundColor: '#1e90ff', borderRadius: 8, marginBottom: 16 },
  title: { fontSize: 48, color: '#fff', marginBottom: 8, textAlign: 'center' },
  subtitle: { color: '#fff', textAlign: 'center', marginBottom: 24, maxWidth: 600 },
  playButton: { backgroundColor: '#fff', paddingVertical: 14, paddingHorizontal: 36, borderRadius: 30, marginBottom: 24 },
  playText: { color: '#7b2cbf', fontSize: 18, textAlign: 'center' },
  features: { gap: 6, alignItems: 'center' },
});
