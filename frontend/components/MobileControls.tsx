import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

interface Props {
  onMove: (direction: 'up' | 'down' | 'left' | 'right') => void;
  onAction: () => void;
}

export default function MobileControls({ onMove, onAction }: Props) {
  
  const handleMove = async (direction: 'up' | 'down' | 'left' | 'right') => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {}
    onMove(direction);
  };

  const handleAction = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch (e) {}
    onAction();
  };

  return (
    <View style={styles.controlsContainer}>
      {/* Кнопка действия */}
      <View style={styles.actionButtonContainer}>
        <Pressable
          style={styles.actionButton}
          onPress={handleAction}
        >
          <Text style={styles.actionIcon}>✋</Text>
        </Pressable>
        <Text style={styles.actionLabel}>Действие</Text>
      </View>

      {/* Крестовина управления */}
      <View style={styles.dPadContainer}>
        {/* Верх */}
        <Pressable
          style={[styles.dPadButton, styles.dPadUp]}
          onPress={() => handleMove('up')}
        >
          <Text style={styles.dPadIcon}>▲</Text>
        </Pressable>

        {/* Лево и Право */}
        <View style={styles.horizontalContainer}>
          <Pressable
            style={[styles.dPadButton, styles.dPadLeft]}
            onPress={() => handleMove('left')}
          >
            <Text style={styles.dPadIcon}>◄</Text>
          </Pressable>

          {/* Центральная кнопка */}
          <View style={styles.centerButton} />

          <Pressable
            style={[styles.dPadButton, styles.dPadRight]}
            onPress={() => handleMove('right')}
          >
            <Text style={styles.dPadIcon}>►</Text>
          </Pressable>
        </View>

        {/* Низ */}
        <Pressable
          style={[styles.dPadButton, styles.dPadDown]}
          onPress={() => handleMove('down')}
        >
          <Text style={styles.dPadIcon}>▼</Text>
        </Pressable>
      </View>

      {/* Подсказки */}
      <View style={styles.hintsContainer}>
        <Text style={styles.hintText}>🎮 Движение</Text>
        <Text style={styles.hintText}>✋ Взаимодействие</Text>
        <Text style={styles.hintText}>💬 Диалоги</Text>
        <Text style={styles.hintText}>⚔️ Драки</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  controlsContainer: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    zIndex: 50,
  },
  actionButtonContainer: {
    position: 'absolute',
    top: -100,
    left: 40,
    alignItems: 'center',
    zIndex: 51,
  },
  actionButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#B8860B',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  actionIcon: {
    fontSize: 32,
    color: '#FFFFFF',
  },
  actionLabel: {
    color: '#CCCCCC',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  dPadContainer: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dPadButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4A4A4A',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#666666',
  },
  dPadIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  dPadUp: {
    marginBottom: 10,
  },
  dPadDown: {
    marginTop: 10,
  },
  horizontalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  dPadLeft: {
    marginRight: 10,
  },
  dPadRight: {
    marginLeft: 10,
  },
  centerButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  hintsContainer: {
    position: 'absolute',
    left: -150,
    top: 30,
    zIndex: 10,
  },
  hintText: {
    color: '#888888',
    fontSize: 12,
    marginBottom: 4,
  },
});