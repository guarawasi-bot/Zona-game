import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Location } from '../data/gameData';
import * as Haptics from 'expo-haptics';

interface Props {
  currentLocation: Location | undefined;
  stageLocations: Location[];
  currentStage: 'sizo' | 'etap' | 'zone';
  onLocationChange: (locationId: string) => void;
  advanceStage: (newStage: 'sizo' | 'etap' | 'zone') => void;
}

export default function LocationPanel({ 
  currentLocation, 
  stageLocations, 
  currentStage, 
  onLocationChange, 
  advanceStage 
}: Props) {

  const handleLocationPress = async (locationId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onLocationChange(locationId);
  };

  const handleAdvanceStage = async (newStage: 'sizo' | 'etap' | 'zone') => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    advanceStage(newStage);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['rgba(0, 0, 0, 0.9)', 'rgba(0, 0, 0, 0.7)']}
        style={styles.panel}
      >
        {/* Название текущей локации */}
        <View style={styles.currentLocationContainer}>
          <Text style={styles.currentLocationText}>
            {currentLocation?.name || 'Неизвестная локация'}
          </Text>
        </View>

        {/* Список локаций текущего этапа */}
        <ScrollView 
          style={styles.locationsScrollView}
          showsVerticalScrollIndicator={false}
        >
          {stageLocations.map(location => (
            <Pressable
              key={location.id}
              style={styles.locationButton}
              onPress={() => handleLocationPress(location.id)}
              android_ripple={{ color: 'rgba(255, 255, 255, 0.2)' }}
            >
              <LinearGradient
                colors={
                  currentLocation?.id === location.id
                    ? ['#1E90FF', '#4169E1']
                    : ['#4A4A4A', '#666666']
                }
                style={styles.locationButtonGradient}
              >
                <Text style={[
                  styles.locationButtonText,
                  currentLocation?.id === location.id && styles.activeLocationText
                ]}>
                  {location.name.length > 20 
                    ? location.name.substring(0, 20) + '...' 
                    : location.name
                  }
                </Text>
              </LinearGradient>
            </Pressable>
          ))}
        </ScrollView>

        {/* Кнопки перехода к следующему этапу */}
        <View style={styles.advanceContainer}>
          {currentStage === 'sizo' && (
            <Pressable
              style={styles.advanceButton}
              onPress={() => handleAdvanceStage('etap')}
              android_ripple={{ color: '#90EE90' }}
            >
              <LinearGradient
                colors={['#228B22', '#32CD32']}
                style={styles.advanceButtonGradient}
              >
                <Text style={styles.advanceButtonText}>🚂 На этап</Text>
              </LinearGradient>
            </Pressable>
          )}
          
          {currentStage === 'etap' && (
            <Pressable
              style={styles.advanceButton}
              onPress={() => handleAdvanceStage('zone')}
              android_ripple={{ color: '#90EE90' }}
            >
              <LinearGradient
                colors={['#228B22', '#32CD32']}
                style={styles.advanceButtonGradient}
              >
                <Text style={styles.advanceButtonText}>🏢 На зону</Text>
              </LinearGradient>
            </Pressable>
          )}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 150,
    left: 20,
    zIndex: 20,
  },
  panel: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#666666',
    minWidth: 180,
    maxHeight: 200,
  },
  currentLocationContainer: {
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#666666',
  },
  currentLocationText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  locationsScrollView: {
    maxHeight: 100,
  },
  locationButton: {
    marginVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  locationButtonGradient: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: 'center',
  },
  locationButtonText: {
    color: '#CCCCCC',
    fontSize: 12,
    textAlign: 'center',
  },
  activeLocationText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  advanceContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#666666',
  },
  advanceButton: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  advanceButtonGradient: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  advanceButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});