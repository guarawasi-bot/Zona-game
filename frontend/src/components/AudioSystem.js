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

  // Симуляция воспроизведения шансона (в реальной версии будут настоящие треки)
  const shansonTracks = [
    { id: 1, title: "Владимирский централ", artist: "Михаил Круг" },
    { id: 2, title: "Мурка", artist: "Народная" },
    { id: 3, title: "Гоп-стоп", artist: "Александр Розенбаум" },
    { id: 4, title: "Этап на север", artist: "Михаил Круг" },
    { id: 5, title: "Кольщик", artist: "Катя Огонёк" }
  ];

  useEffect(() => {
    if (enabled && gameSettings.audio.shanson_enabled) {
      playRandomTrack();
    }
  }, [enabled, currentLocation]);

  const playRandomTrack = () => {
    if (gameSettings.audio.random_tracks) {
      const randomTrack = shansonTracks[Math.floor(Math.random() * shansonTracks.length)];
      setCurrentTrack(randomTrack);
      setIsPlaying(true);
      
      // Симулируем воспроизведение трека
      setTimeout(() => {
        if (gameSettings.audio.random_tracks) {
          playRandomTrack();
        }
      }, 180000); // 3 минуты на трек
    }
  };

  const togglePlayback = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      playRandomTrack();
    }
  };

  const skipTrack = () => {
    if (isPlaying) {
      playRandomTrack();
    }
  };

  const adjustVolume = (newVolume) => {
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  if (!enabled) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50">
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