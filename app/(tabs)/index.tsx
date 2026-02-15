import React, { useState, useEffect } from 'react';
import type { Socket } from 'socket.io-client';
import { StyleSheet, View, TextInput, Alert, SafeAreaView, ScrollView, TouchableOpacity, Button } from 'react-native';
import * as Network from 'expo-network';

import Tablero from './Tablero';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

// Tablero de ejemplo 10x10
const INITIAL_BOARD = [
  ['S', 'O', 'C', 'K', 'E', 'T', 'A', 'B', 'C', 'D'],
  ['R', 'E', 'A', 'C', 'T', 'N', 'A', 'T', 'I', 'V'],
  ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
  ['H', 'O', 'S', 'T', 'G', 'A', 'M', 'E', 'K', 'L'],
  ['M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V'],
  ['W', 'I', 'F', 'I', 'Z', 'A', 'B', 'C', 'D', 'E'],
  ['F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O'],
  ['P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y'],
  ['Z', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
  ['J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S'],
];

const WORDS = ['SOCKET', 'REACT', 'HOST', 'WIFI'];

export default function HomeScreen() {
  const [role, setRole] = useState<'host' | 'guest' | null>(null);
  const [ipAddress, setIpAddress] = useState('');
  const [hostIpInput, setHostIpInput] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);
  const [remoteFoundCells, setRemoteFoundCells] = useState<any[]>([]);
  const [gameStatus, setGameStatus] = useState('disconnected');
  useEffect(() => {
    (async () => {
      try {
        const ip = await Network.getIpAddressAsync();
        setIpAddress(ip || 'Desconocida');
      } catch (e) {
        console.log('Error obteniendo IP', e);
      }
    })();
  }, []);

  const connectToServer = async (ip: string) => {
    try {
      const mod = await import('socket.io-client');
      const ioFn = (mod as any).io || (mod as any).default || mod;
      const newSocket = ioFn(`http://${ip}:3000`, { transports: ['websocket'] });

      newSocket.on('connect', () => {
        setGameStatus('playing');
        Alert.alert('Conectado', '¡Te has unido a la partida!');
      });

      newSocket.on('update_board', (data: any) => {
        setRemoteFoundCells(prev => [...prev, ...data.coordinates]);
      });

      setSocket(newSocket as any);
    } catch (e) {
      console.log('Error cargando o conectando socket.io-client', e);
      Alert.alert('Error', 'No se pudo conectar al servidor');
    }
  };

  const onPalabraEncontrada = (palabra: string, coordinates: any[]) => {
    if (socket) {
      socket.emit('found_word', { word: palabra, coordinates });
    }
    Alert.alert("¡Encontrado!", `Encontraste: ${palabra}`);
  };

  if (!role) {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.contentContainer}>
          <ThemedText type="title" style={styles.title}>Multiplayer</ThemedText>
          <ThemedText style={styles.subtitle}>Selecciona tu modo de juego</ThemedText>
          <View style={styles.cardRow}>
            <TouchableOpacity style={styles.card} onPress={() => setRole('host')}>
              <ThemedText style={styles.cardTitle}>👑\nSoy Host</ThemedText>
              <ThemedText style={styles.cardDesc}>Crea una nueva partida y comparte el código</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.card} onPress={() => setRole('guest')}>
              <ThemedText style={styles.cardTitle}>🎯\nSoy Invitado</ThemedText>
              <ThemedText style={styles.cardDesc}>Únete a una partida existente</ThemedText>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.backButton} onPress={() => setRole(null)}>
            <ThemedText style={styles.backText}>← Volver al Menú</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </SafeAreaView>
    );
  }

  if (gameStatus === 'disconnected') {
    return (
      <SafeAreaView style={styles.container}>
        <ThemedView style={styles.contentContainer}>
          <ThemedText type="title" style={styles.title}>{role === 'host' ? 'Configurar Host' : 'Unirse como Invitado'}</ThemedText>
          <ThemedText>Ingresa la IP del Servidor (PC):</ThemedText>
          <TextInput
            style={styles.input}
            placeholder="Ej: 192.168.1.5"
            value={hostIpInput}
            onChangeText={setHostIpInput}
            keyboardType="numeric"
            placeholderTextColor="#888"
          />
          <Button title="Conectar" onPress={() => connectToServer(hostIpInput)} />
          <View style={{ height: 10 }} />
          <Button title="Volver" onPress={() => setRole(null)} color="red" />
        </ThemedView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <ThemedText type="title" style={styles.title}>Sopa de Letras</ThemedText>
        <ThemedText style={styles.subtitle}>Rol: {role.toUpperCase()}</ThemedText>
        
        <Tablero 
          tablero={INITIAL_BOARD}
          palabras={WORDS}
          onPalabraEncontrada={onPalabraEncontrada}
          palabrasEncontradasRemotas={remoteFoundCells}
        />
        
        <View style={styles.footer}>
          <ThemedText>Palabras a encontrar:</ThemedText>
          <ThemedText type="defaultSemiBold">{WORDS.join(', ')}</ThemedText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  cardRow: { flexDirection: 'row', gap: 20, marginTop: 20, marginBottom: 20 },
  card: { flex: 1, backgroundColor: '#e8f8f5', padding: 24, borderRadius: 16, alignItems: 'center', marginHorizontal: 8 },
  cardTitle: { fontSize: 22, textAlign: 'center', marginBottom: 8 },
  cardDesc: { textAlign: 'center', color: '#444' },
  backButton: { marginTop: 12, backgroundColor: '#dfe7ff', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 24 },
  backText: { color: '#1f3bff' },
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#666',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: '80%',
    marginBottom: 20,
    paddingHorizontal: 10,
    marginTop: 10,
    borderRadius: 5,
    color: '#000',
  },
  footer: {
    marginTop: 20,
    padding: 10,
    alignItems: 'center',
  },
});
