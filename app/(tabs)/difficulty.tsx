import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';

export default function DifficultyScreen() {
  const router = useRouter();

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Selecciona la Dificultad</ThemedText>
      <ThemedText style={styles.subtitle}>Elige el nivel que prefieras</ThemedText>

      <View style={styles.row}>
        <TouchableOpacity style={styles.diffCard} onPress={() => router.back()}>
          <ThemedText style={styles.diffTitle}>😊\nFácil</ThemedText>
          <ThemedText>8x8 - 5 palabras</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.diffCard} onPress={() => router.back()}>
          <ThemedText style={styles.diffTitle}>🤔\nMedio</ThemedText>
          <ThemedText>12x12 - 8 palabras</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.diffCard} onPress={() => router.back()}>
          <ThemedText style={styles.diffTitle}>🔥\nDifícil</ThemedText>
          <ThemedText>15x15 - 12 palabras</ThemedText>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <ThemedText>← Volver</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 36, marginBottom: 8 },
  subtitle: { color: '#666', marginBottom: 20 },
  row: { flexDirection: 'row', gap: 16, marginBottom: 20 },
  diffCard: { flex: 1, backgroundColor: '#fff5f7', padding: 20, borderRadius: 12, alignItems: 'center', marginHorizontal: 8 },
  diffTitle: { fontSize: 20, marginBottom: 8, textAlign: 'center' },
  back: { marginTop: 12, backgroundColor: '#eee', padding: 10, borderRadius: 20 },
});
