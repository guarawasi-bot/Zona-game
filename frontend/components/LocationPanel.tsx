import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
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
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (e) {}
    onLocationChange(locationId);
  };

  const handleAdvanceStage = async (newStage: 'sizo' | 'etap' | 'zone') => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } catch (e) {}
    advanceStage(newStage);
  };

  return (
    <View style={styles.container}>
      <View style={styles.panel}>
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
              style={[
                styles.locationButton,
                currentLocation?.id === location.id && styles.activeLocationButton
              ]}
              onPress={() => handleLocationPress(location.id)}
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
            </Pressable>
          ))}
        </ScrollView>

        {/* Кнопки перехода к следующему этапу */}
        <View style={styles.advanceContainer}>
          {currentStage === 'sizo' && (
            <Pressable
              style={styles.advanceButton}
              onPress={() => handleAdvanceStage('etap')}
            >
              <Text style={styles.advanceButtonText}>🚂 На этап</Text>
            </Pressable>
          )}
          
          {currentStage === 'etap' && (
            <Pressable
              style={styles.advanceButton}
              onPress={() => handleAdvanceStage('zone')}
            >
              <Text style={styles.advanceButtonText}>🏢 На зону</Text>
            </Pressable>
          )}
        </View>
      </View>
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
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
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
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#4A4A4A',
    borderRadius: 8,
    alignItems: 'center',
  },
  activeLocationButton: {
    backgroundColor: '#1E90FF',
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
    backgroundColor: '#228B22',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  advanceButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});