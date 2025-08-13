import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Player } from '../data/gameData';

interface Props {
  player: Player;
}

export default function PlayerStatsPanel({ player }: Props) {
  
  const getProgressColor = (value: number, max: number = 100) => {
    const percentage = (value / max) * 100;
    if (percentage > 70) return ['#32CD32', '#228B22'];
    if (percentage > 40) return ['#FFD700', '#FFA500'];
    return ['#DC143C', '#B22222'];
  };

  const ProgressBar = ({ value, max = 100, label }: { value: number, max?: number, label: string }) => {
    const percentage = Math.max(0, Math.min(100, (value / max) * 100));
    const colors = getProgressColor(value, max);
    
    return (
      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>{label}</Text>
          <Text style={styles.progressValue}>{value}/{max}</Text>
        </View>
        <View style={styles.progressBarBg}>
          <LinearGradient
            colors={colors}
            style={[styles.progressBarFill, { width: `${percentage}%` }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.9)', 'rgba(0, 0, 0, 0.7)']}
        style={styles.panel}
      >
        {/* Статус игрока */}
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>{player.status || 'новичок'}</Text>
        </View>
        
        {/* Статистики */}
        <View style={styles.statsContainer}>
          <ProgressBar value={player.health} label="Здоровье" />
          <ProgressBar value={player.energy} label="Энергия" />
          <ProgressBar value={player.respect || 25} label="Уважение" />
          <ProgressBar value={player.authority || 10} label="Авторитет" />
        </View>

        {/* Дополнительные показатели */}
        <View style={styles.additionalStats}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Деньги:</Text>
            <Text style={styles.statValue}>{player.money} ₽</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Уровень:</Text>
            <Text style={styles.statValue}>{player.level}</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 20,
  },
  panel: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#666666',
    minWidth: 200,
  },
  statusContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  statusText: {
    color: '#FFD700',
    fontSize: 16,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statsContainer: {
    marginBottom: 12,
  },
  progressContainer: {
    marginBottom: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  progressLabel: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  progressValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  additionalStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#CCCCCC',
    fontSize: 10,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});