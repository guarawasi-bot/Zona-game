import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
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
      try {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } catch (e) {}
      
      updateGameState({
        activeQuest: quest
      });

      setSelectedQuest(quest);
    }
  };

  const getQuestStatusColor = (status: string) => {
    switch(status) {
      case 'active': 
        return '#1E90FF';
      case 'completed': 
        return '#32CD32';
      case 'available': 
        return '#FFD700';
      default: 
        return '#666666';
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

  const ProgressBar = ({ current, total }: { current: number, total: number }) => {
    const percentage = Math.max(0, Math.min(100, (current / total) * 100));
    
    return (
      <View style={styles.progressContainer}>
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${percentage}%` }]} />
        </View>
        <Text style={styles.progressText}>{current}/{total}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.background}>
        {/* Заголовок */}
        <View style={styles.header}>
          <Text style={styles.title}>📋 Задания</Text>
          <Pressable style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>✕</Text>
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
                    selectedQuest?.id === quest.id && styles.selectedQuest,
                    { backgroundColor: 'rgba(0, 0, 0, 0.8)' }
                  ]}
                  onPress={() => setSelectedQuest(quest)}
                >
                  <View style={styles.questHeader}>
                    <Text style={styles.questTitle}>{quest.title}</Text>
                    <View style={[
                      styles.questStatusBadge,
                      { backgroundColor: getQuestStatusColor(quest.status) }
                    ]}>
                      <Text style={styles.questStatusText}>
                        {getQuestStatusText(quest.status)}
                      </Text>
                    </View>
                  </View>
                  
                  <Text style={styles.questDescription}>{quest.description}</Text>
                  
                  {quest.status === 'active' && (
                    <ProgressBar current={1} total={quest.objectives.length} />
                  )}

                  {/* Награды */}
                  <View style={styles.rewardsContainer}>
                    {quest.reward.experience && (
                      <Text style={styles.rewardText}>⭐ {quest.reward.experience} опыта</Text>
                    )}
                    {quest.reward.money && (
                      <Text style={styles.rewardText}>💰 {quest.reward.money} руб</Text>
                    )}
                    {quest.reward.respect && (
                      <Text style={styles.rewardText}>🏆 +{quest.reward.respect} уважения</Text>
                    )}
                  </View>

                  {quest.status === 'available' && (
                    <Pressable
                      style={styles.startQuestButton}
                      onPress={() => handleQuestStart(quest)}
                    >
                      <Text style={styles.startQuestButtonText}>Начать задание</Text>
                    </Pressable>
                  )}
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Детали выбранного квеста */}
          {selectedQuest && (
            <View style={styles.questDetailsContainer}>
              <Text style={styles.sectionTitle}>Детали задания</Text>
              
              <View style={styles.questDetailsCard}>
                <Text style={styles.selectedQuestTitle}>{selectedQuest.title}</Text>
                <Text style={styles.selectedQuestDescription}>{selectedQuest.description}</Text>

                {/* Список задач */}
                <View style={styles.objectivesContainer}>
                  <Text style={styles.objectivesTitle}>Задачи:</Text>
                  {selectedQuest.objectives.map((objective, index) => (
                    <View key={index} style={styles.objectiveItem}>
                      <Text style={styles.objectiveIcon}>
                        {selectedQuest.status === 'completed' ? '✅' :
                         selectedQuest.status === 'active' && index === 0 ? '🔘' : '⚪'}
                      </Text>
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
                  {selectedQuest.reward.experience && (
                    <Text style={styles.detailedRewardText}>
                      ⭐ {selectedQuest.reward.experience} очков опыта
                    </Text>
                  )}
                  {selectedQuest.reward.money && (
                    <Text style={styles.detailedRewardText}>
                      💰 {selectedQuest.reward.money} рублей
                    </Text>
                  )}
                  {selectedQuest.reward.respect && (
                    <Text style={styles.detailedRewardText}>
                      🏆 +{selectedQuest.reward.respect} к уважению
                    </Text>
                  )}
                  {selectedQuest.reward.zone_knowledge && (
                    <Text style={styles.detailedRewardText}>
                      📚 +{selectedQuest.reward.zone_knowledge} знания зоны
                    </Text>
                  )}
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Статистика игрока */}
        <View style={styles.playerStatsContainer}>
          <View style={styles.playerStatsBackground}>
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
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
    backgroundColor: '#2C2C2C',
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
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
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
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#666666',
  },
  selectedQuest: {
    borderColor: '#1E90FF',
    borderWidth: 2,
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
  questStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  questStatusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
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
    backgroundColor: '#32CD32',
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
  rewardText: {
    color: '#CCCCCC',
    fontSize: 10,
    marginRight: 12,
    marginBottom: 4,
  },
  startQuestButton: {
    backgroundColor: '#1E90FF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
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
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 16,
    borderRadius: 12,
    flex: 1,
    borderWidth: 1,
    borderColor: '#666666',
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
  objectiveIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  objectiveText: {
    color: '#CCCCCC',
    fontSize: 14,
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
  detailedRewardText: {
    color: '#CCCCCC',
    fontSize: 14,
    marginBottom: 6,
  },
  playerStatsContainer: {
    marginTop: 20,
  },
  playerStatsBackground: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#666666',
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