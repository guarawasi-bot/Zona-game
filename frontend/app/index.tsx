import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  Dimensions,
  Alert
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { gameData } from '../data/gameData';
import GameCanvas from '../components/GameCanvas';

const { width, height } = Dimensions.get('window');

export default function Index() {
  const [gameState, setGameState] = useState({
    currentLocation: 'sizo_cell',
    currentStage: 'sizo' as const,
    player: {
      ...gameData.player,
      current_stage: 'sizo' as const
    },
    activeDialogue: null,
    activeQuest: gameData.quests.find(q => q.status === 'active'),
    inCombat: false,
    gameStarted: false,
    storyIntroShown: false
  });

  const startGame = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {
      // Haptics may not be available on web
    }
    
    setGameState(prev => ({
      ...prev,
      gameStarted: true,
      storyIntroShown: true
    }));
  };

  const updateGameState = (updates: any) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const advanceStage = (newStage: 'sizo' | 'etap' | 'zone') => {
    let newLocation = '';
    switch(newStage) {
      case 'etap':
        newLocation = 'train_car';
        break;
      case 'zone':
        newLocation = 'zone_entry';
        break;
      default:
        newLocation = 'sizo_cell';
    }

    setGameState(prev => ({
      ...prev,
      currentStage: newStage,
      currentLocation: newLocation,
      player: {
        ...prev.player,
        current_stage: newStage,
        position: { x: 100, y: 200 }
      }
    }));
  };

  if (!gameState.gameStarted) {
    return (
      <View style={styles.container}>
        <StatusBar hidden />
        <View style={styles.menuContainer}>
          <View style={styles.titleSection}>
            <Text style={styles.mainTitle}>ЗОНА</Text>
            <Text style={styles.subtitle}>Русская Тюрьма</Text>
            <Text style={styles.description}>
              Аркадная игра про выживание от СИЗО до зоны
            </Text>
          </View>

          {!gameState.storyIntroShown && (
            <View style={styles.storyContainer}>
              <Text style={styles.storyText}>
                {gameData.story.introduction}
              </Text>
            </View>
          )}

          <View style={styles.buttonContainer}>
            <Pressable
              style={styles.startButton}
              onPress={startGame}
            >
              <Text style={styles.startButtonText}>Начать отсидку</Text>
            </Pressable>
            
            <Text style={styles.warning}>
              Игра содержит тюремный сленг и реалистичные ситуации
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.gameContainer}>
      <StatusBar hidden />
      <GameCanvas
        gameState={gameState}
        updateGameState={updateGameState}
        advanceStage={advanceStage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  menuContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
    maxWidth: width * 0.8,
    alignSelf: 'center',
  },
  titleSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  mainTitle: {
    fontSize: Math.min(width * 0.1, 64),
    fontWeight: 'bold',
    color: '#DC143C',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: 'rgba(220, 20, 60, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: Math.min(width * 0.05, 28),
    color: '#CCCCCC',
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: Math.min(width * 0.03, 18),
    color: '#999999',
    textAlign: 'center',
    lineHeight: 24,
  },
  storyContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#666666',
    maxWidth: '100%',
    marginVertical: 20,
  },
  storyText: {
    fontSize: 16,
    color: '#CCCCCC',
    lineHeight: 22,
    textAlign: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  startButton: {
    backgroundColor: '#8B0000',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 250,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#DC143C',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  warning: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  gameContainer: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
});