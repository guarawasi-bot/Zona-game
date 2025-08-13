import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ImageBackground,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ScreenOrientation from 'expo-screen-orientation';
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

  useEffect(() => {
    // Принудительная горизонтальная ориентация
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    
    return () => {
      ScreenOrientation.unlockAsync();
    };
  }, []);

  const startGame = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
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
        <LinearGradient
          colors={['#1a1a1a', '#8B0000', '#1a1a1a']}
          style={styles.gradientBackground}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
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
                android_ripple={{ color: '#FF6B6B' }}
              >
                <LinearGradient
                  colors={['#8B0000', '#B22222', '#DC143C']}
                  style={styles.buttonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={styles.startButtonText}>Начать отсидку</Text>
                </LinearGradient>
              </Pressable>
              
              <Text style={styles.warning}>
                Игра содержит тюремный сленг и реалистичные ситуации
              </Text>
            </View>
          </View>
        </LinearGradient>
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
  gradientBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
    maxWidth: width * 0.8,
  },
  titleSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  mainTitle: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: '#8B0000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 28,
    color: '#CCCCCC',
    fontWeight: '600',
    marginBottom: 16,
  },
  description: {
    fontSize: 18,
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
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#8B0000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    marginBottom: 16,
  },
  buttonGradient: {
    paddingHorizontal: 40,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 250,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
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