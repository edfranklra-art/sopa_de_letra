import React, { useState, useRef } from 'react';
import { View, StyleSheet, PanResponder } from 'react-native';
import Celda from './Celda';

const GRID_SIZE = 10;
const CELL_SIZE = 37; // 35 (tamaño) + 2 (margen)

type Coordinate = { row: number; col: number };

type TableroProps = {
  tablero: string[][];
  palabras: string[];
  onPalabraEncontrada: (palabra: string, coords: Coordinate[]) => void;
  palabrasEncontradasRemotas: Coordinate[];
};

export default function Tablero({ tablero, palabras, onPalabraEncontrada, palabrasEncontradasRemotas }: TableroProps) {
  const [selectedCells, setSelectedCells] = useState<Coordinate[]>([]);
  const [localFoundCells, setLocalFoundCells] = useState<Coordinate[]>([]);
  
  const boardRef = useRef<View>(null);
  const boardLayout = useRef({ x: 0, y: 0, width: 0, height: 0 });

  const getCellFromCoordinates = (touchX: number, touchY: number): Coordinate | null => {
    const relativeX = touchX - boardLayout.current.x;
    const relativeY = touchY - boardLayout.current.y;

    const col = Math.floor(relativeX / CELL_SIZE);
    const row = Math.floor(relativeY / CELL_SIZE);

    if (col >= 0 && col < GRID_SIZE && row >= 0 && row < GRID_SIZE) {
      return { row, col };
    }
    return null;
  };

  const isLineValid = (start: Coordinate, end: Coordinate) => {
    const dx = Math.abs(end.col - start.col);
    const dy = Math.abs(end.row - start.row);
    return (dx === 0 || dy === 0 || dx === dy);
  };

  const getLineCells = (start: Coordinate, end: Coordinate) => {
    const cells: Coordinate[] = [];
    const dx = end.col - start.col;
    const dy = end.row - start.row;
    const steps = Math.max(Math.abs(dx), Math.abs(dy));

    const xStep = dx / steps;
    const yStep = dy / steps;

    for (let i = 0; i <= steps; i++) {
      cells.push({
        row: Math.round(start.row + i * yStep),
        col: Math.round(start.col + i * xStep),
      });
    }
    return cells;
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: (evt, gestureState) => {
        const cell = getCellFromCoordinates(gestureState.x0, gestureState.y0);
        if (cell) {
          setSelectedCells([cell]);
        }
      },

      onPanResponderMove: (evt, gestureState) => {
        if (selectedCells.length === 0) return;
        const startCell = selectedCells[0];
        const currentCell = getCellFromCoordinates(gestureState.moveX, gestureState.moveY);

        if (startCell && currentCell) {
          if (isLineValid(startCell, currentCell)) {
            const line = getLineCells(startCell, currentCell);
            setSelectedCells(line);
          }
        }
      },

      onPanResponderRelease: () => {
        if (selectedCells.length > 0) {
          const word = selectedCells.map(c => tablero[c.row][c.col]).join('');
          const isWord = palabras.includes(word);
          const isReverse = palabras.includes(word.split('').reverse().join(''));

          if (isWord || isReverse) {
            const foundWord = isWord ? word : word.split('').reverse().join('');
            setLocalFoundCells(prev => [...prev, ...selectedCells]);
            onPalabraEncontrada(foundWord, selectedCells);
          }
        }
        setSelectedCells([]);
      },
    })
  ).current;

  const allFoundCells = [...localFoundCells, ...palabrasEncontradasRemotas];

  const isCellActive = (r: number, c: number, list: Coordinate[]) => {
    return list.some(cell => cell.row === r && cell.col === c);
  };

  return (
    <View
      ref={boardRef}
      style={styles.boardContainer}
      {...panResponder.panHandlers}
      onLayout={() => {
        boardRef.current?.measure((x, y, width, height, pageX, pageY) => {
          boardLayout.current = { x: pageX, y: pageY, width, height };
        });
      }}
    >
      {tablero.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((letter, colIndex) => {
            let estado: 'normal' | 'selected' | 'found' = 'normal';
            if (isCellActive(rowIndex, colIndex, allFoundCells)) estado = 'found';
            if (isCellActive(rowIndex, colIndex, selectedCells)) estado = 'selected';

            return (
              <Celda
                key={`${rowIndex}-${colIndex}`}
                letra={letter}
                estado={estado}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  boardContainer: {
    alignSelf: 'center',
    backgroundColor: '#eee',
    padding: 5,
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
  },
});