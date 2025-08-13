import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { gameData, Quest, Player } from '../data/gameData';
import * as Haptics from 'expo-haptics';

interface Props {
  activeQuest: Quest | undefined;
  allQuests: Quest[];
  player: Player;
  onClose: () => void;
  updateGameState: (updates: any) => void;
}

export default function QuestSystem({ activeQuest, allQuests, player, onClose, updateGameState }: Props) {
  const [selectedQuest, setSelectedQuest] = useState<Quest | undefined>(activeQuest);

  const handleQuestStart = async (quest: Quest) => {
    if (quest.status === 'available') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      updateGameState({
        activeQuest: quest
      });

      setSelectedQuest(quest);
    }
  };

  const getQuestStatusColor = (status: string) => {
    switch(status) {
      case 'active': 
        return ['#1E90FF', '#4169E1'];
      case 'completed': 
        return ['#32CD32', '#228B22'];
      case 'available': 
        return ['#FFD700', '#FFA500'];
      default: 
        return ['#666666', '#4A4A4A'];
    }
  };

  const getQuestStatusText = (status: string) => {
    switch(status) {
      case 'active': return 'Активное';
      case 'completed': return 'Завершено';
      case 'available': return 'Доступно';
      default: return 'Заблокировано';
    }
  };

  const getQuestStatusIcon = (status: string) => {
    switch(status) {
      case 'active': return 'play-circle';
      case 'completed': return 'checkmark-circle';
      case 'available': return 'radio-button-off';
      default: return 'lock-closed';
    }
  };

  const ProgressBar = ({ current, total }: { current: number, total: number }) => {
    const percentage = Math.max(0, Math.min(100, (current / total) * 100));
    
    return (
      <View style={styles.progressContainer}>
        <View style={styles.progressBg}>
          <LinearGradient
            colors={['#32CD32', '#228B22']}
            style={[styles.progressFill, { width: `${percentage}%` }]}
          />
        </View>
        <Text style={styles.progressText}>{current}/{total}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#2C2C2C', '#1a1a1a', '#0f0f0f']}
        style={styles.background}
      >
        {/* Заголовок */}
        <View style={styles.header}>
          <Text style={styles.title}>📋 Задания</Text>
          <Pressable
            style={styles.closeButton}
            onPress={onClose}
            android_ripple={{ color: 'rgba(255, 255, 255, 0.3)' }}
          >
            <Ionicons name="close" size={24} color="#FFFFFF" />
          </Pressable>
        </View>

        <View style={styles.content}>
          {/* Список квестов */}
          <View style={styles.questListContainer}>
            <Text style={styles.sectionTitle}>Доступные задания</Text>
            
            <ScrollView 
              style={styles.questScrollView}
              showsVerticalScrollIndicator={false}
            >
              {allQuests.map((quest) => (
                <Pressable
                  key={quest.id}
                  style={[
                    styles.questItem,
                    selectedQuest?.id === quest.id && styles.selectedQuest
                  ]}
                  onPress={() => setSelectedQuest(quest)}
                  android_ripple={{ color: 'rgba(255, 255, 255, 0.1)' }}
                >
                  <LinearGradient
                    colors={['rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 0.6)']}
                    style={styles.questItemBackground}
                  >
                    <View style={styles.questHeader}>
                      <Text style={styles.questTitle}>{quest.title}</Text>
                      <View style={styles.questStatusContainer}>
                        <LinearGradient
                          colors={getQuestStatusColor(quest.status)}
                          style={styles.questStatusBadge}
                        >
                          <Ionicons 
                            name={getQuestStatusIcon(quest.status) as any} 
                            size={12} 
                            color="#FFFFFF" 
                          />
                          <Text style={styles.questStatusText}>
                            {getQuestStatusText(quest.status)}
                          </Text>
                        </LinearGradient>
                      </View>
                    </View>
                    
                    <Text style={styles.questDescription}>{quest.description}</Text>
                    
                    {/* Прогресс квеста */}
                    {quest.status === 'active' && (
                      <ProgressBar current={1} total={quest.objectives.length} />
                    )}

                    {/* Награды */}
                    <View style={styles.rewardsContainer}>
                      {quest.reward.experience && (
                        <View style={styles.rewardItem}>
                          <Ionicons name="star" size={12} color="#1E90FF" />
                          <Text style={styles.rewardText}>{quest.reward.experience} опыта</Text>
                        </View>
                      )}
                      {quest.reward.money && (
                        <View style={styles.rewardItem}>
                          <Ionicons name="cash" size={12} color="#FFD700" />
                          <Text style={styles.rewardText}>{quest.reward.money} руб</Text>
                        </View>
                      )}
                      {quest.reward.respect && (
                        <View style={styles.rewardItem}>
                          <Ionicons name="trophy" size={12} color="#32CD32" />
                          <Text style={styles.rewardText}>+{quest.reward.respect} уважения</Text>
                        </View>
                      )}
                    </View>

                    {/* Кнопка начать квест */}
                    {quest.status === 'available' && (
                      <Pressable
                        style={styles.startQuestButton}
                        onPress={() => handleQuestStart(quest)}
                        android_ripple={{ color: '#87CEEB' }}
                      >
                        <LinearGradient
                          colors={['#1E90FF', '#4169E1']}
                          style={styles.startQuestButtonGradient}
                        >
                          <Text style={styles.startQuestButtonText}>Начать задание</Text>
                        </LinearGradient>
                      </Pressable>
                    )}
                  </LinearGradient>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Детали выбранного квеста */}
          {selectedQuest && (
            <View style={styles.questDetailsContainer}>
              <Text style={styles.sectionTitle}>Детали задания</Text>
              
              <LinearGradient
                colors={['rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 0.6)']}
                style={styles.questDetailsCard}
              >
                <Text style={styles.selectedQuestTitle}>{selectedQuest.title}</Text>
                <Text style={styles.selectedQuestDescription}>{selectedQuest.description}</Text>

                {/* Список задач */}
                <View style={styles.objectivesContainer}>
                  <Text style={styles.objectivesTitle}>Задачи:</Text>
                  {selectedQuest.objectives.map((objective, index) => (
                    <View key={index} style={styles.objectiveItem}>
                      <Ionicons 
                        name={
                          selectedQuest.status === 'completed' ? 'checkmark-circle' :
                          selectedQuest.status === 'active' && index === 0 ? 'radio-button-on' :
                          'radio-button-off'
                        } 
                        size={16} 
                        color={
                          selectedQuest.status === 'completed' ? '#32CD32' :
                          selectedQuest.status === 'active' && index === 0 ? '#1E90FF' :
                          '#666666'
                        }
                      />
                      <Text style={[
                        styles.objectiveText,
                        selectedQuest.status === 'completed' && styles.completedObjective,
                        selectedQuest.status === 'active' && index === 0 && styles.activeObjective
                      ]}>
                        {objective}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Подробные награды */}
                <View style={styles.detailedRewards}>
                  <Text style={styles.rewardsTitle}>Награды:</Text>
                  <View style={styles.rewardsList}>
                    {selectedQuest.reward.experience && (
                      <View style={styles.detailedRewardItem}>
                        <Ionicons name="star" size={16} color="#1E90FF" />
                        <Text style={styles.detailedRewardText}>
                          {selectedQuest.reward.experience} очков опыта
                        </Text>
                      </View>
                    )}
                    {selectedQuest.reward.money && (
                      <View style={styles.detailedRewardItem}>
                        <Ionicons name="cash" size={16} color="#FFD700" />
                        <Text style={styles.detailedRewardText}>
                          {selectedQuest.reward.money} рублей
                        </Text>
                      </View>
                    )}
                    {selectedQuest.reward.respect && (
                      <View style={styles.detailedRewardItem}>
                        <Ionicons name="trophy" size={16} color="#32CD32" />
                        <Text style={styles.detailedRewardText}>
                          +{selectedQuest.reward.respect} к уважению
                        </Text>
                      </View>
                    )}
                    {selectedQuest.reward.zone_knowledge && (
                      <View style={styles.detailedRewardItem}>
                        <Ionicons name="book" size={16} color="#9932CC" />
                        <Text style={styles.detailedRewardText}>
                          +{selectedQuest.reward.zone_knowledge} знания зоны
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </LinearGradient>
            </View>
          )}
        </View>

        {/* Статистика игрока */}
        <View style={styles.playerStatsContainer}>
          <LinearGradient
            colors={['rgba(0, 0, 0, 0.9)', 'rgba(0, 0, 0, 0.7)']}
            style={styles.playerStatsBackground}
          >
            <Text style={styles.statsTitle}>Статистика игрока</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Уровень</Text>
                <Text style={styles.statValue}>{player.level}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Опыт</Text>
                <Text style={styles.statValue}>{player.experience}</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Деньги</Text>
                <Text style={styles.statValue}>{player.money} ₽</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Репутация</Text>
                <Text style={styles.statValue}>{player.reputation}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  questListContainer: {
    flex: 1,
    marginRight: 20,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  questScrollView: {
    flex: 1,
  },
  questItem: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  selectedQuest: {
    borderWidth: 2,
    borderColor: '#1E90FF',
  },
  questItemBackground: {
    padding: 16,
  },
  questHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  questTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },
  questStatusContainer: {
    alignItems: 'flex-end',
  },
  questStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  questStatusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  questDescription: {
    color: '#CCCCCC',
    fontSize: 12,
    marginBottom: 12,
    lineHeight: 16,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressBg: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    overflow: 'hidden',
    marginRight: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  rewardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
    marginBottom: 4,
  },
  rewardText: {
    color: '#CCCCCC',
    fontSize: 10,
    marginLeft: 4,
  },
  startQuestButton: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  startQuestButtonGradient: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignItems: 'center',
  },
  startQuestButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  questDetailsContainer: {
    flex: 1,
  },
  questDetailsCard: {
    padding: 16,
    borderRadius: 12,
    flex: 1,
  },
  selectedQuestTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  selectedQuestDescription: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  objectivesContainer: {
    marginBottom: 16,
  },
  objectivesTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  objectiveItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
  },
  objectiveText: {
    color: '#CCCCCC',
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
    lineHeight: 18,
  },
  completedObjective: {
    color: '#32CD32',
    textDecorationLine: 'line-through',
  },
  activeObjective: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  detailedRewards: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    borderRadius: 8,
  },
  rewardsTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  rewardsList: {
    flexDirection: 'column',
  },
  detailedRewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailedRewardText: {
    color: '#CCCCCC',
    fontSize: 14,
    marginLeft: 8,
  },
  playerStatsContainer: {
    marginTop: 20,
  },
  playerStatsBackground: {
    padding: 16,
    borderRadius: 12,
  },
  statsTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#CCCCCC',
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});