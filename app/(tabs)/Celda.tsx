import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type CeldaProps = {
  letra: string;
  estado: 'normal' | 'selected' | 'found';
};

const CELL_SIZE = 35;

export default function Celda({ letra, estado }: CeldaProps) {
  let backgroundColor = '#fff';
  let textColor = '#000';

  if (estado === 'selected') {
    backgroundColor = '#4da6ff'; // Azul al seleccionar
    textColor = '#fff';
  } else if (estado === 'found') {
    backgroundColor = '#4caf50'; // Verde al encontrar
    textColor = '#fff';
  }

  return (
    <View style={[styles.celda, { backgroundColor }]}>
      <Text style={[styles.texto, { color: textColor }]}>{letra}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  celda: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 1,
    borderRadius: 4,
  },
  texto: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});