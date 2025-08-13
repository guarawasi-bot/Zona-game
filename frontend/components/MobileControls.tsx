import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

interface Props {
  onMove: (direction: 'up' | 'down' | 'left' | 'right') => void;
  onAction: () => void;
}

export default function MobileControls({ onMove, onAction }: Props) {
  
  const handleMove = async (direction: 'up' | 'down' | 'left' | 'right') => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onMove(direction);
  };

  const handleAction = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onAction();
  };

  return (
    <View style={styles.controlsContainer}>
      {/* Кнопка действия */}
      <View style={styles.actionButtonContainer}>
        <Pressable
          style={styles.actionButton}
          onPress={handleAction}
          android_ripple={{ color: '#FFD700', borderless: true, radius: 35 }}
        >
          <LinearGradient
            colors={['#B8860B', '#DAA520', '#FFD700']}
            style={styles.actionButtonGradient}
          >
            <Ionicons name="hand-left" size={28} color="#FFFFFF" />
          </LinearGradient>
        </Pressable>
        <Text style={styles.actionLabel}>Действие</Text>
      </View>

      {/* Крестовина управления */}
      <View style={styles.dPadContainer}>
        {/* Верх */}
        <Pressable
          style={[styles.dPadButton, styles.dPadUp]}
          onPress={() => handleMove('up')}
          android_ripple={{ color: 'rgba(255, 255, 255, 0.3)', borderless: true, radius: 30 }}
        >
          <LinearGradient
            colors={['#4A4A4A', '#666666']}
            style={styles.dPadButtonGradient}
          >
            <Ionicons name="chevron-up" size={32} color="#FFFFFF" />
          </LinearGradient>
        </Pressable>

        {/* Лево и Право */}
        <View style={styles.horizontalContainer}>
          <Pressable
            style={[styles.dPadButton, styles.dPadLeft]}
            onPress={() => handleMove('left')}
            android_ripple={{ color: 'rgba(255, 255, 255, 0.3)', borderless: true, radius: 30 }}
          >
            <LinearGradient
              colors={['#4A4A4A', '#666666']}
              style={styles.dPadButtonGradient}
            >
              <Ionicons name="chevron-back" size={32} color="#FFFFFF" />
            </LinearGradient>
          </Pressable>

          {/* Центральная кнопка */}
          <View style={styles.centerButton} />

          <Pressable
            style={[styles.dPadButton, styles.dPadRight]}
            onPress={() => handleMove('right')}
            android_ripple={{ color: 'rgba(255, 255, 255, 0.3)', borderless: true, radius: 30 }}
          >
            <LinearGradient
              colors={['#4A4A4A', '#666666']}
              style={styles.dPadButtonGradient}
            >
              <Ionicons name="chevron-forward" size={32} color="#FFFFFF" />
            </LinearGradient>
          </Pressable>
        </View>

        {/* Низ */}
        <Pressable
          style={[styles.dPadButton, styles.dPadDown]}
          onPress={() => handleMove('down')}
          android_ripple={{ color: 'rgba(255, 255, 255, 0.3)', borderless: true, radius: 30 }}
        >
          <LinearGradient
            colors={['#4A4A4A', '#666666']}
            style={styles.dPadButtonGradient}
          >
            <Ionicons name="chevron-down" size={32} color="#FFFFFF" />
          </LinearGradient>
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
    borderRadius: 35,
    elevation: 8,
    shadowColor: '#B8860B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  actionButtonGradient: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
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
    borderRadius: 30,
    elevation: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    overflow: 'hidden',
  },
  dPadButtonGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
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
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});