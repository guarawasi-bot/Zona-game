import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { gameData, NPC, Player } from '../data/gameData';
import * as Haptics from 'expo-haptics';

interface Props {
  player: Player;
  enemy: NPC;
  onCombatEnd: (result: { result: string; playerUpdates: any }) => void;
}

export default function CombatSystem({ player, enemy, onCombatEnd }: Props) {
  const [playerHealth, setPlayerHealth] = useState(player.health);
  const [enemyHealth, setEnemyHealth] = useState(enemy.health || 100);
  const [playerEnergy, setPlayerEnergy] = useState(player.energy);
  const [combatLog, setCombatLog] = useState<string[]>([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [combatActive, setCombatActive] = useState(true);

  const addToCombatLog = (message: string) => {
    setCombatLog(prev => [...prev.slice(-4), message]);
  };

  const playerAttack = async (move: any) => {
    if (!isPlayerTurn || !combatActive) return;

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    const energyCost = move.energy_cost || 0;
    if (playerEnergy < energyCost) {
      Alert.alert("Недостаточно энергии!", "Вы слишком устали для этого действия");
      return;
    }

    setPlayerEnergy(prev => Math.max(0, prev - energyCost));

    let damage = move.damage || 0;
    let message = '';

    switch(move.id) {
      case 'punch':
        damage = Math.floor(damage + Math.random() * 10);
        message = `Вы нанесли удар! Урон: ${damage}`;
        setEnemyHealth(prev => Math.max(0, prev - damage));
        break;
      case 'block':
        message = "Вы заняли оборонительную позицию";
        break;
      case 'intimidate':
        if (Math.random() > 0.5) {
          message = "Ваше запугивание сработало! Противник растерян";
          setIsPlayerTurn(true);
          addToCombatLog(message);
          return;
        } else {
          message = "Запугивание не сработало";
        }
        break;
    }

    addToCombatLog(message);
    setIsPlayerTurn(false);

    // Проверяем победу
    if (enemyHealth - damage <= 0) {
      setTimeout(() => endCombat('victory'), 1000);
      return;
    }

    // Ход противника
    setTimeout(() => enemyTurn(), 1500);
  };

  const enemyTurn = async () => {
    if (!combatActive) return;

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const enemyDamage = Math.floor(10 + Math.random() * 15);
    const newPlayerHealth = Math.max(0, playerHealth - enemyDamage);
    
    setPlayerHealth(newPlayerHealth);
    addToCombatLog(`${enemy.name} атакует! Урон: ${enemyDamage}`);

    if (newPlayerHealth <= 0) {
      setTimeout(() => endCombat('defeat'), 1000);
      return;
    }

    setIsPlayerTurn(true);
  };

  const endCombat = (result: string) => {
    setCombatActive(false);
    
    let playerUpdates: any = {
      health: playerHealth,
      energy: playerEnergy
    };

    if (result === 'victory') {
      playerUpdates.experience = player.experience + 50;
      playerUpdates.reputation = Math.min(100, player.reputation + 15);
      playerUpdates.money = player.money + 100;
      
      Alert.alert("Победа!", "Вы одержали победу в бою!");
    } else if (result === 'defeat') {
      playerUpdates.health = Math.max(1, playerHealth);
      playerUpdates.reputation = Math.max(0, player.reputation - 10);
      
      Alert.alert("Поражение...", "Вы проиграли бой");
    }

    setTimeout(() => {
      onCombatEnd({ result, playerUpdates });
    }, 2000);
  };

  const handleEscape = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (Math.random() > 0.3) { // 70% шанс убежать
      addToCombatLog("Вы успешно сбежали из боя!");
      setTimeout(() => {
        onCombatEnd({
          result: 'escaped',
          playerUpdates: {
            health: playerHealth,
            energy: Math.max(0, playerEnergy - 20),
            reputation: Math.max(0, player.reputation - 5)
          }
        });
      }, 1000);
    } else {
      addToCombatLog("Побег не удался!");
      setIsPlayerTurn(false);
      setTimeout(() => enemyTurn(), 1000);
    }
  };

  const ProgressBar = ({ value, max, color }: { value: number, max: number, color: string[] }) => {
    const percentage = Math.max(0, Math.min(100, (value / max) * 100));
    
    return (
      <View style={styles.progressBarBg}>
        <LinearGradient
          colors={color}
          style={[styles.progressBarFill, { width: `${percentage}%` }]}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#8B0000', '#2C2C2C', '#1a1a1a']}
        style={styles.background}
      >
        {/* Заголовок боя */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>⚔️ ДРАКА!</Text>
          <Text style={styles.subtitle}>Бой с {enemy.name}</Text>
        </View>

        {/* Статы персонажей */}
        <View style={styles.statsContainer}>
          {/* Игрок */}
          <View style={styles.fighterContainer}>
            <LinearGradient
              colors={['#1E90FF', '#4169E1']}
              style={styles.fighterCard}
            >
              <Text style={styles.fighterName}>{player.name}</Text>
              
              <View style={styles.statContainer}>
                <Text style={styles.statLabel}>Здоровье</Text>
                <Text style={styles.statValue}>{playerHealth}/100</Text>
                <ProgressBar 
                  value={playerHealth} 
                  max={100} 
                  color={['#32CD32', '#228B22']} 
                />
              </View>
              
              <View style={styles.statContainer}>
                <Text style={styles.statLabel}>Энергия</Text>
                <Text style={styles.statValue}>{playerEnergy}/100</Text>
                <ProgressBar 
                  value={playerEnergy} 
                  max={100} 
                  color={['#FFD700', '#FFA500']} 
                />
              </View>
            </LinearGradient>
          </View>

          {/* Противник */}
          <View style={styles.fighterContainer}>
            <LinearGradient
              colors={['#DC143C', '#B22222']}
              style={styles.fighterCard}
            >
              <Text style={styles.fighterName}>{enemy.name}</Text>
              
              <View style={styles.statContainer}>
                <Text style={styles.statLabel}>Здоровье</Text>
                <Text style={styles.statValue}>{enemyHealth}/{enemy.health || 100}</Text>
                <ProgressBar 
                  value={enemyHealth} 
                  max={enemy.health || 100} 
                  color={['#32CD32', '#228B22']} 
                />
              </View>
              
              <View style={styles.statusContainer}>
                <Text style={styles.statusText}>
                  {enemy.hostile ? 'Враждебен' : 'Нейтрален'}
                </Text>
                <Text style={styles.typeText}>{enemy.type}</Text>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* Лог боя */}
        <View style={styles.logContainer}>
          <LinearGradient
            colors={['rgba(0, 0, 0, 0.9)', 'rgba(0, 0, 0, 0.7)']}
            style={styles.logBackground}
          >
            <Text style={styles.logTitle}>Ход боя</Text>
            <ScrollView 
              style={styles.logScrollView}
              showsVerticalScrollIndicator={false}
            >
              {combatLog.map((log, index) => (
                <View key={index} style={styles.logEntry}>
                  <Text style={styles.logText}>{log}</Text>
                </View>
              ))}
            </ScrollView>
          </LinearGradient>
        </View>

        {/* Действия в бою */}
        {combatActive && isPlayerTurn && (
          <View style={styles.actionsContainer}>
            <Text style={styles.turnTitle}>Ваш ход</Text>
            
            <ScrollView 
              style={styles.actionsScrollView}
              showsVerticalScrollIndicator={false}
            >
              {gameData.combatMoves.map((move) => (
                <Pressable
                  key={move.id}
                  style={[
                    styles.actionButton,
                    playerEnergy < (move.energy_cost || 0) && styles.disabledButton
                  ]}
                  onPress={() => playerAttack(move)}
                  disabled={playerEnergy < (move.energy_cost || 0)}
                  android_ripple={{ color: 'rgba(255, 255, 255, 0.3)' }}
                >
                  <LinearGradient
                    colors={
                      move.id === 'punch' ? ['#DC143C', '#B22222'] :
                      move.id === 'block' ? ['#1E90FF', '#4169E1'] :
                      ['#8B00FF', '#9932CC']
                    }
                    style={styles.actionButtonGradient}
                  >
                    <View style={styles.actionButtonContent}>
                      <Ionicons 
                        name={
                          move.id === 'punch' ? 'flash' :
                          move.id === 'block' ? 'shield' :
                          'chatbubble'
                        } 
                        size={24} 
                        color="#FFFFFF" 
                      />
                      <View style={styles.actionDetails}>
                        <Text style={styles.actionName}>{move.name}</Text>
                        <Text style={styles.actionDescription}>{move.description}</Text>
                        <Text style={styles.actionCost}>
                          {move.damage > 0 && `Урон: ${move.damage} | `}
                          Энергия: -{move.energy_cost || 0}
                        </Text>
                      </View>
                    </View>
                  </LinearGradient>
                </Pressable>
              ))}
            </ScrollView>

            {/* Кнопка побега */}
            <Pressable
              style={styles.escapeButton}
              onPress={handleEscape}
              android_ripple={{ color: 'rgba(255, 255, 255, 0.2)' }}
            >
              <LinearGradient
                colors={['#4A4A4A', '#666666']}
                style={styles.escapeButtonGradient}
              >
                <Ionicons name="exit" size={20} color="#FFFFFF" />
                <Text style={styles.escapeButtonText}>Попытаться сбежать</Text>
              </LinearGradient>
            </Pressable>
          </View>
        )}

        {/* Ход противника */}
        {combatActive && !isPlayerTurn && (
          <View style={styles.waitingContainer}>
            <Text style={styles.waitingText}>Ход противника...</Text>
            <View style={styles.loadingDots}>
              <View style={[styles.dot, styles.dotAnimated]} />
              <View style={[styles.dot, styles.dotAnimated]} />
              <View style={[styles.dot, styles.dotAnimated]} />
            </View>
          </View>
        )}

        {/* Результат боя */}
        {!combatActive && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Бой завершен!</Text>
            <Text style={styles.resultText}>Возвращение к игре...</Text>
          </View>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    padding: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    color: '#CCCCCC',
    fontSize: 18,
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  fighterContainer: {
    flex: 1,
    marginHorizontal: 8,
  },
  fighterCard: {
    padding: 16,
    borderRadius: 12,
    elevation: 5,
  },
  fighterName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  statContainer: {
    marginBottom: 12,
  },
  statLabel: {
    color: '#CCCCCC',
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'right',
    marginBottom: 4,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  statusContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  typeText: {
    color: '#CCCCCC',
    fontSize: 10,
    marginTop: 2,
  },
  logContainer: {
    height: 120,
    marginBottom: 20,
  },
  logBackground: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
  },
  logTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  logScrollView: {
    flex: 1,
  },
  logEntry: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  logText: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  actionsContainer: {
    flex: 1,
  },
  turnTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  actionsScrollView: {
    flex: 1,
  },
  actionButton: {
    marginVertical: 6,
    borderRadius: 8,
    overflow: 'hidden',
  },
  disabledButton: {
    opacity: 0.5,
  },
  actionButtonGradient: {
    padding: 16,
  },
  actionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionDetails: {
    flex: 1,
    marginLeft: 12,
  },
  actionName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionDescription: {
    color: '#CCCCCC',
    fontSize: 12,
    marginTop: 2,
  },
  actionCost: {
    color: '#CCCCCC',
    fontSize: 10,
    marginTop: 2,
  },
  escapeButton: {
    marginTop: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  escapeButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  escapeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    marginLeft: 8,
  },
  waitingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waitingText: {
    color: '#FFFFFF',
    fontSize: 18,
    marginBottom: 16,
  },
  loadingDots: {
    flexDirection: 'row',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 4,
  },
  dotAnimated: {
    opacity: 0.5,
  },
  resultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  resultText: {
    color: '#CCCCCC',
    fontSize: 16,
  },
});