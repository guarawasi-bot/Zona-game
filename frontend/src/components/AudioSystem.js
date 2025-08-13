import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';
import { gameData, gameSettings } from '../mock';

const AudioSystem = ({ currentLocation, enabled }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [volume, setVolume] = useState(gameSettings.audio.volume);
  const audioRef = useRef(null);

  // Проверяем, должна ли играть музыка в текущей локации
  const currentLocationData = gameData.locations.find(loc => loc.id === currentLocation);
  const shouldPlayMusic = currentLocationData?.music_enabled && enabled;

  // Треки для текущей локации
  const locationTracks = currentLocationData?.music_tracks || [];
  const availableTracks = gameData.shansonTracks.filter(track => 
    locationTracks.includes(track.id)
  );

  useEffect(() => {
    if (shouldPlayMusic && availableTracks.length > 0) {
      playLocationTrack();
    } else {
      stopMusic();
    }
  }, [currentLocation, enabled]);

  const playLocationTrack = () => {
    if (availableTracks.length > 0) {
      const randomTrack = availableTracks[Math.floor(Math.random() * availableTracks.length)];
      setCurrentTrack(randomTrack);
      setIsPlaying(true);
      
      // Симулируем воспроизведение трека
      setTimeout(() => {
        if (shouldPlayMusic && gameSettings.audio.location_based) {
          playLocationTrack();
        }
      }, 120000); // 2 минуты на трек
    }
  };

  const stopMusic = () => {
    setIsPlaying(false);
    setCurrentTrack(null);
  };

  const togglePlayback = () => {
    if (isPlaying) {
      stopMusic();
    } else if (shouldPlayMusic) {
      playLocationTrack();
    }
  };

  const skipTrack = () => {
    if (isPlaying && availableTracks.length > 1) {
      playLocationTrack();
    }
  };

  // Скрытый аудио элемент для будущей интеграции
  const renderAudioElement = () => (
    <audio
      ref={audioRef}
      preload="none"
      volume={volume}
      style={{ display: 'none' }}
    />
  );

  // Не показываем аудиосистему если музыка не должна играть в этой локации
  if (!shouldPlayMusic) return null;

  return (
    <div className="fixed bottom-4 left-4 z-30">
      <Card className="bg-black bg-opacity-90 text-white border-gray-600 border-2">
        <div className="p-3 space-y-2">
          {/* Индикатор локации */}
          <div className="text-center">
            <div className="text-xs text-gray-400">
              🎵 Музыка в локации
            </div>
            <div className="text-xs font-bold text-yellow-400">
              {currentLocationData?.name}
            </div>
          </div>

          {/* Текущий трек */}
          {currentTrack && (
            <div className="text-center">
              <div className="text-sm font-bold text-yellow-400">
                {currentTrack.title}
              </div>
              <div className="text-xs text-gray-300">
                {currentTrack.artist}
              </div>
            </div>
          )}

          {/* Контролы */}
          <div className="flex items-center space-x-2">
            <Button
              onClick={togglePlayback}
              size="sm"
              variant="outline"
              className="p-2 bg-gray-700 hover:bg-gray-600 border-gray-500"
            >
              {isPlaying ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </Button>

            <Button
              onClick={skipTrack}
              size="sm"
              variant="outline"
              className="p-2 bg-gray-700 hover:bg-gray-600 border-gray-500"
              disabled={!isPlaying || availableTracks.length <= 1}
            >
              <SkipForward size={16} />
            </Button>

            {/* Регулятор громкости */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 accent-yellow-500"
            />
          </div>

          {/* Индикатор воспроизведения */}
          {isPlaying && (
            <div className="flex items-center justify-center space-x-1">
              <div className="w-1 h-3 bg-yellow-500 animate-pulse"></div>
              <div className="w-1 h-4 bg-yellow-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-1 h-2 bg-yellow-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <div className="w-1 h-5 bg-yellow-500 animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

  return (
    <div className="fixed bottom-4 left-4 z-30">
      <Card className="bg-black bg-opacity-80 text-white border-gray-600">
        <div className="p-3 space-y-2">
          {/* Текущий трек */}
          {currentTrack && (
            <div className="text-center">
              <div className="text-sm font-bold text-yellow-400">
                🎵 {currentTrack.title}
              </div>
              <div className="text-xs text-gray-300">
                {currentTrack.artist}
              </div>
            </div>
          )}

          {/* Контролы */}
          <div className="flex items-center space-x-2">
            <Button
              onClick={togglePlayback}
              size="sm"
              variant="outline"
              className="p-2 bg-gray-700 hover:bg-gray-600 border-gray-500"
            >
              {isPlaying ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </Button>

            <Button
              onClick={skipTrack}
              size="sm"
              variant="outline"
              className="p-2 bg-gray-700 hover:bg-gray-600 border-gray-500"
              disabled={!isPlaying}
            >
              <SkipForward size={16} />
            </Button>

            {/* Регулятор громкости */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => adjustVolume(parseFloat(e.target.value))}
              className="w-16 accent-yellow-500"
            />
          </div>

          {/* Индикатор воспроизведения */}
          {isPlaying && (
            <div className="flex items-center justify-center space-x-1">
              <div className="w-1 h-3 bg-yellow-500 animate-pulse"></div>
              <div className="w-1 h-4 bg-yellow-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-1 h-2 bg-yellow-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
              <div className="w-1 h-5 bg-yellow-500 animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
          )}
        </div>
      </Card>

      {/* Скрытый аудио элемент для будущей интеграции */}
      <audio
        ref={audioRef}
        preload="none"
        volume={volume}
        style={{ display: 'none' }}
      />
    </div>
  );
};

export default AudioSystem;