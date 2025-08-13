import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  StatusBar,
  Alert
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { gameData } from '../data/gameData';
import DialogSystem from './DialogSystem';
import CombatSystem from './CombatSystem';
import QuestSystem from './QuestSystem';
import MobileControls from './MobileControls';
import PlayerStatsPanel from './PlayerStatsPanel';
import LocationPanel from './LocationPanel';

const { width, height } = Dimensions.get('window');

interface Props {
  gameState: any;
  updateGameState: (updates: any) => void;
  advanceStage: (newStage: 'sizo' | 'etap' | 'zone') => void;
}

export default function GameCanvas({ gameState, updateGameState, advanceStage }: Props) {
  const [viewMode, setViewMode] = useState<'exploration' | 'dialogue' | 'combat' | 'quest'>('exploration');
  const [selectedNpc, setSelectedNpc] = useState<any>(null);

  const currentLocation = gameData.locations.find(loc => loc.id === gameState.currentLocation);
  const currentStageLocations = gameData.locations.filter(loc => loc.stage === gameState.currentStage);
  
  const locationNpcs = currentLocation?.npcs ? 
    currentLocation.npcs.map(npcId => gameData.npcs.find(npc => npc.id === npcId)).filter(Boolean) : [];

  const handlePlayerMove = async (direction: 'up' | 'down' | 'left' | 'right') => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (e) {}
    
    const currentPos = gameState.player.position;
    const newPos = { ...currentPos };
    const moveSpeed = 25;
    
    switch(direction) {
      case 'left':
        newPos.x = Math.max(50, currentPos.x - moveSpeed);
        break;
      case 'right':
        newPos.x = Math.min(width - 150, currentPos.x + moveSpeed);
        break;
      case 'up':
        newPos.y = Math.max(50, currentPos.y - moveSpeed);
        break;
      case 'down':
        newPos.y = Math.min(height - 150, currentPos.y + moveSpeed);
        break;
    }

    updateGameState({
      player: { ...gameState.player, position: newPos }
    });
  };

  const handleNpcInteraction = async (npc: any) => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {}
    
    setSelectedNpc(npc);
    
    // 20% шанс рассказать шутку
    if (Math.random() < 0.2 && npc.humor && npc.humor.length > 0) {
      Alert.alert(
        `${npc.name} рассказывает анекдот`,
        npc.humor[0],
        [
          { text: '😂 Смеяться', onPress: () => handleJokeReaction(15) },
          { text: '😐 Промолчать', onPress: () => handleJokeReaction(0) },
        ]
      );
    } else {
      setViewMode('dialogue');
    }
  };

  const handleJokeReaction = (energyBoost: number) => {
    const newEnergy = Math.min(100, gameState.player.energy + energyBoost);
    updateGameState({
      player: { ...gameState.player, energy: newEnergy }
    });
    setViewMode('dialogue');
  };

  const handleLocationChange = async (locationId: string) => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {}
    
    updateGameState({
      currentLocation: locationId,
      player: { ...gameState.player, position: { x: 100, y: height / 2 } }
    });
  };

  const handleActionPress = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch (e) {}
    
    // Проверяем близость к NPCs
    const nearbyNpc = locationNpcs.find((npc: any, index: number) => {
      const npcPos = { x: 200 + index * 100, y: height / 2 };
      const playerPos = gameState.player.position;
      const distance = Math.sqrt(
        Math.pow(npcPos.x - playerPos.x, 2) + Math.pow(npcPos.y - playerPos.y, 2)
      );
      return distance < 80;
    });
    
    if (nearbyNpc) {
      handleNpcInteraction(nearbyNpc);
    } else {
      Alert.alert('Действие', 'Рядом никого нет для взаимодействия');
    }
  };

  const getNpcColor = (npc: any) => {
    switch(npc.status) {
      case 'вор в законе': return '#FFD700';
      case 'пахан': return '#8B00FF';
      case 'блатной': return '#1E90FF';
      case 'мужик': return '#32CD32';
      case 'мусор': return '#DC143C';
      case 'опущенный': return '#808080';
      default: return '#666666';
    }
  };

  const getNpcIcon = (npc: any) => {
    switch(npc.status) {
      case 'вор в законе': return '👑';
      case 'пахан': return '💀';
      case 'блатной': return '💰';
      case 'мужик': return '👤';
      case 'мусор': return '🛡️';
      case 'опущенный': return '😔';
      default: return '❓';
    }
  };

  if (viewMode === 'dialogue' && selectedNpc) {
    return (
      <DialogSystem
        npc={selectedNpc}
        player={gameState.player}
        onClose={() => {
          setViewMode('exploration');
          setSelectedNpc(null);
        }}
        onCombat={() => setViewMode('combat')}
        updateGameState={updateGameState}
      />
    );
  }

  if (viewMode === 'combat' && selectedNpc) {
    return (
      <CombatSystem
        player={gameState.player}
        enemy={selectedNpc}
        onCombatEnd={(result) => {
          setViewMode('exploration');
          setSelectedNpc(null);
          updateGameState({
            player: { ...gameState.player, ...result.playerUpdates }
          });
        }}
      />
    );
  }

  if (viewMode === 'quest') {
    return (
      <QuestSystem
        activeQuest={gameState.activeQuest}
        allQuests={gameData.quests}
        player={gameState.player}
        onClose={() => setViewMode('exploration')}
        updateGameState={updateGameState}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      {/* Фон игрового поля */}
      <View style={styles.gameField}>
        {/* Персонаж игрока */}
        <View 
          style={[
            styles.player,
            {
              left: gameState.player.position.x,
              top: gameState.player.position.y,
            }
          ]}
        >
          <View style={styles.playerCircle}>
            <Text style={styles.playerText}>В</Text>
          </View>
        </View>

        {/* NPCs */}
        {locationNpcs.map((npc: any, index: number) => (
          <Pressable
            key={npc.id}
            style={[
              styles.npc,
              {
                left: 200 + index * 100,
                top: height / 2 - 30,
                backgroundColor: getNpcColor(npc),
              }
            ]}
            onPress={() => handleNpcInteraction(npc)}
          >
            <Text style={styles.npcIcon}>{getNpcIcon(npc)}</Text>
            
            {/* Подпись NPC */}
            <View style={styles.npcLabel}>
              <Text style={styles.npcName}>{npc.name}</Text>
              <Text style={styles.npcStatus}>{npc.status}</Text>
            </View>
          </Pressable>
        ))}

        {/* Интерактивные объекты */}
        <View style={[styles.interactiveObject, { bottom: 60, left: 60 }]}>
          <Text style={styles.objectText}>🛏️</Text>
        </View>
        <View style={[styles.interactiveObject, { bottom: 60, right: 60 }]}>
          <Text style={styles.objectText}>🚿</Text>
        </View>
      </View>

      {/* Индикатор текущего этапа */}
      <View style={styles.stageIndicator}>
        <View style={styles.stageIndicatorBg}>
          <Text style={styles.stageText}>
            {gameState.currentStage === 'sizo' && '📋 СИЗО'}
            {gameState.currentStage === 'etap' && '🚂 ЭТАП'}
            {gameState.currentStage === 'zone' && '🏢 ЗОНА'}
          </Text>
        </View>
      </View>

      {/* Панель локации */}
      <LocationPanel
        currentLocation={currentLocation}
        stageLocations={currentStageLocations}
        currentStage={gameState.currentStage}
        onLocationChange={handleLocationChange}
        advanceStage={advanceStage}
      />

      {/* Панель статистики игрока */}
      <PlayerStatsPanel player={gameState.player} />

      {/* Кнопка квестов */}
      <Pressable
        style={styles.questButton}
        onPress={() => setViewMode('quest')}
      >
        <View style={styles.questButtonBg}>
          <Text style={styles.questButtonText}>Задания</Text>
          {gameState.activeQuest && (
            <View style={styles.questBadge}>
              <Text style={styles.questBadgeText}>!</Text>
            </View>
          )}
        </View>
      </Pressable>

      {/* Мобильные контролы */}
      <MobileControls
        onMove={handlePlayerMove}
        onAction={handleActionPress}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  gameField: {
    flex: 1,
    backgroundColor: '#2C2C2C',
    position: 'relative',
  },
  player: {
    position: 'absolute',
    width: 50,
    height: 50,
    zIndex: 10,
  },
  playerCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1E90FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#87CEEB',
  },
  playerText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  npc: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  npcIcon: {
    fontSize: 24,
  },
  npcLabel: {
    position: 'absolute',
    top: -50,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666666',
    minWidth: 80,
    alignItems: 'center',
  },
  npcName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  npcStatus: {
    color: '#FFD700',
    fontSize: 10,
  },
  interactiveObject: {
    position: 'absolute',
    width: 40,
    height: 40,
    backgroundColor: 'rgba(139, 69, 19, 0.8)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#8B4513',
  },
  objectText: {
    fontSize: 20,
  },
  stageIndicator: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 20,
  },
  stageIndicatorBg: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#666666',
  },
  stageText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
  questButton: {
    position: 'absolute',
    top: 80,
    right: 20,
    zIndex: 20,
    borderRadius: 8,
    overflow: 'hidden',
  },
  questButtonBg: {
    backgroundColor: '#B8860B',
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  questButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  questBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#DC143C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  questBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});