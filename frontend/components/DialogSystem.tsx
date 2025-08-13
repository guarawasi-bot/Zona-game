import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { gameData, NPC, Player } from '../data/gameData';
import * as Haptics from 'expo-haptics';

interface Props {
  npc: NPC;
  player: Player;
  onClose: () => void;
  onCombat: () => void;
  updateGameState: (updates: any) => void;
}

export default function DialogSystem({ npc, player, onClose, onCombat, updateGameState }: Props) {
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [showChoices, setShowChoices] = useState(false);

  const currentDialogue = npc.dialogue[currentDialogueIndex];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentDialogueIndex === 0) {
        setShowChoices(true);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentDialogueIndex]);

  const handleChoice = async (choice: any) => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {}
    
    const newReputation = player.reputation + (choice.reputation_effect || 0);
    const newEnergy = player.energy - (choice.energy_cost || 0);
    const newRespect = (player.respect || 25) + (choice.respect_effect || 0);

    updateGameState({
      player: {
        ...player,
        reputation: Math.max(0, Math.min(100, newReputation)),
        energy: Math.max(0, newEnergy),
        respect: Math.max(0, Math.min(100, newRespect))
      }
    });

    const effectText = choice.reputation_effect > 0 ? "Репутация повышена!" : 
                      choice.reputation_effect < 0 ? "Репутация понижена!" : "Нейтральный ответ";
    
    Alert.alert(effectText, `Репутация: ${choice.reputation_effect || 0}\nУважение: ${choice.respect_effect || 0}`);

    if (choice.combat_chance && Math.random() * 100 < choice.combat_chance) {
      Alert.alert(
        "Драка!",
        `${npc.name} разозлился и хочет подраться!`,
        [{ text: "К бою!", onPress: onCombat }]
      );
      return;
    }

    if (currentDialogueIndex < npc.dialogue.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1);
      setShowChoices(false);
    } else {
      onClose();
    }
  };

  const getNpcTypeColor = (type: string) => {
    switch(type) {
      case 'guard':
      case 'sizo_guard':
        return '#DC143C';
      case 'boss':
      case 'vor':
      case 'pakhan':
        return '#FFD700';
      default:
        return '#32CD32';
    }
  };

  const getNpcTypeText = (type: string) => {
    switch(type) {
      case 'guard':
      case 'sizo_guard':
        return 'Охранник';
      case 'vor':
        return 'Вор в законе';
      case 'pakhan':
        return 'Пахан';
      case 'boss':
        return 'Авторитет';
      default:
        return 'Заключенный';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.background}>
        {/* Кнопка возврата */}
        <Pressable
          style={styles.backButton}
          onPress={onClose}
        >
          <Text style={styles.backButtonText}>← Назад</Text>
        </Pressable>

        {/* Информация об NPC */}
        <View style={styles.npcInfoContainer}>
          <View style={[
            styles.npcAvatar,
            { backgroundColor: getNpcTypeColor(npc.type) }
          ]}>
            <Text style={styles.npcAvatarText}>{npc.name.charAt(0)}</Text>
          </View>
          
          <View style={styles.npcDetails}>
            <Text style={styles.npcName}>{npc.name}</Text>
            <View style={styles.npcTypeBadge}>
              <Text style={styles.npcTypeText}>{getNpcTypeText(npc.type)}</Text>
            </View>
            <Text style={styles.npcStatus}>{npc.status}</Text>
          </View>
        </View>

        {/* Диалоговое окно */}
        <View style={styles.dialogueContainer}>
          <View style={styles.dialogueBubble}>
            <ScrollView
              style={styles.dialogueScrollView}
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.dialogueText}>
                {currentDialogue}
              </Text>
            </ScrollView>
          </View>
        </View>

        {/* Варианты ответов */}
        {showChoices && (
          <View style={styles.choicesContainer}>
            <Text style={styles.choicesTitle}>Выберите ответ:</Text>
            
            <ScrollView
              style={styles.choicesScrollView}
              showsVerticalScrollIndicator={false}
            >
              {gameData.dialogueChoices.map((choice, index) => (
                <Pressable
                  key={choice.id}
                  style={[
                    styles.choiceButton,
                    {
                      backgroundColor:
                        choice.id === 'respectful' ? '#1E90FF' :
                        choice.id === 'aggressive' ? '#DC143C' :
                        '#4A4A4A'
                    }
                  ]}
                  onPress={() => handleChoice(choice)}
                >
                  <Text style={styles.choiceText}>{choice.text}</Text>
                  <View style={styles.choiceEffects}>
                    {choice.reputation_effect !== 0 && (
                      <Text style={styles.effectText}>
                        Репутация: {choice.reputation_effect > 0 ? '+' : ''}{choice.reputation_effect}
                      </Text>
                    )}
                    {choice.respect_effect !== 0 && (
                      <Text style={styles.effectText}>
                        Уважение: {choice.respect_effect > 0 ? '+' : ''}{choice.respect_effect}
                      </Text>
                    )}
                    {choice.combat_chance && (
                      <Text style={styles.warningText}>
                        Риск драки: {choice.combat_chance}%
                      </Text>
                    )}
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Кнопка продолжить */}
        {!showChoices && (
          <View style={styles.continueContainer}>
            <Pressable
              style={styles.continueButton}
              onPress={() => setShowChoices(true)}
            >
              <Text style={styles.continueButtonText}>Продолжить</Text>
            </Pressable>
          </View>
        )}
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
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 8,
    zIndex: 10,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  npcInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  npcAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  npcAvatarText: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
  npcDetails: {
    flex: 1,
  },
  npcName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  npcTypeBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  npcTypeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  npcStatus: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
  },
  dialogueContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  dialogueBubble: {
    backgroundColor: '#FFFFFF',
    maxWidth: '90%',
    minHeight: 100,
    padding: 20,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#CCCCCC',
  },
  dialogueScrollView: {
    maxHeight: 120,
  },
  dialogueText: {
    color: '#000000',
    fontSize: 18,
    lineHeight: 26,
    textAlign: 'center',
  },
  choicesContainer: {
    flex: 1,
  },
  choicesTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  choicesScrollView: {
    flex: 1,
  },
  choiceButton: {
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
  },
  choiceText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  choiceEffects: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  effectText: {
    color: '#CCCCCC',
    fontSize: 12,
    marginRight: 12,
  },
  warningText: {
    color: '#FFB6C1',
    fontSize: 12,
    marginRight: 12,
  },
  continueContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  continueButton: {
    backgroundColor: '#4A4A4A',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});