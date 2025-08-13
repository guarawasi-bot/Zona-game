import React, { useState, useEffect } from 'react';
import DialogSystem from './DialogSystem';
import QuestSystem from './QuestSystem';
import CombatSystem from './CombatSystem';
import MobileControls from './MobileControls';
import PrisonJokes from './PrisonJokes';
import { gameData } from '../mock';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { toast } from '../hooks/use-toast';

const GameCanvas = ({ gameState, updateGameState, advanceStage }) => {
  const [viewMode, setViewMode] = useState('exploration'); // exploration, dialogue, combat, quest, joke
  const [selectedNpc, setSelectedNpc] = useState(null);

  const currentLocation = gameData.locations.find(loc => loc.id === gameState.currentLocation);
  const currentStageLocations = gameData.locations.filter(loc => loc.stage === gameState.currentStage);
  const locationNpcs = currentLocation && currentLocation.npcs ? currentLocation.npcs.map(npcId => 
    gameData.npcs.find(npc => npc.id === npcId)
  ).filter(Boolean) : [];

  const getStageLocations = () => {
    return gameData.locations.filter(loc => loc.stage === gameState.currentStage);
  };

  const handleJokeBoost = (humorBoost, message) => {
    const newEnergy = Math.min(100, gameState.player.energy + humorBoost);
    updateGameState({
      player: { ...gameState.player, energy: newEnergy }
    });
    
    toast({
      title: message,
      description: `Энергия: ${humorBoost > 0 ? '+' : ''}${humorBoost}`,
    });
  };

  const getNpcColor = (npc) => {
    switch(npc.status) {
      case 'вор в законе': return 'from-yellow-500 to-yellow-700 border-yellow-300'; // Золотой
      case 'пахан': return 'from-purple-500 to-purple-700 border-purple-300'; // Фиолетовый
      case 'блатной': return 'from-blue-500 to-blue-700 border-blue-300'; // Синий
      case 'мужик': return 'from-green-500 to-green-700 border-green-300'; // Зеленый
      case 'охранник': return 'from-red-600 to-red-800 border-red-400'; // Красный
      case 'опущенный': return 'from-gray-400 to-gray-600 border-gray-300'; // Серый
      default: return 'from-gray-500 to-gray-700 border-gray-300';
    }
  };

  const getNpcIcon = (npc) => {
    switch(npc.status) {
      case 'вор в законе': return '👑';
      case 'пахан': return '💀';
      case 'блатной': return '💰';
      case 'мужик': return '👤';
      case 'охранник': return '🛡️';
      case 'опущенный': return '😔';
      default: return '❓';
    }
  };

  const handlePlayerMove = (direction) => {
    const currentPos = gameState.player.position;
    const newPos = { ...currentPos };
    
    switch(direction) {
      case 'left':
        newPos.x = Math.max(50, currentPos.x - 20);
        break;
      case 'right':
        newPos.x = Math.min(350, currentPos.x + 20);
        break;
      case 'up':
        newPos.y = Math.max(50, currentPos.y - 20);
        break;
      case 'down':
        newPos.y = Math.min(250, currentPos.y + 20);
        break;
    }

    updateGameState({
      player: { ...gameState.player, position: newPos }
    });
  };

  const handleNpcInteraction = (npc) => {
    setSelectedNpc(npc);
    
    // Случайный шанс рассказать шутку (20%)
    if (Math.random() < 0.2 && npc.humor && npc.humor.length > 0) {
      setViewMode('joke');
    } else {
      setViewMode('dialogue');
    }
  };

  const handleLocationChange = (locationId) => {
    updateGameState({
      currentLocation: locationId,
      player: { ...gameState.player, position: { x: 100, y: 200 } }
    });
  };

  const startCombat = (enemy) => {
    setSelectedNpc(enemy);
    setViewMode('combat');
  };

  if (viewMode === 'joke' && selectedNpc) {
    return (
      <PrisonJokes
        npc={selectedNpc}
        onClose={() => {
          setViewMode('dialogue');
        }}
        onHumorBoost={handleJokeBoost}
      />
    );
  }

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
          // Обновляем состояние игрока после боя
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
    <div className="relative h-screen bg-gradient-to-b from-gray-800 to-gray-900 overflow-hidden">
      {/* Игровое поле */}
      <div className="relative h-full">
        {/* Фон локации */}
        <div className="absolute inset-0 bg-gray-700 border-2 border-gray-600 rounded-lg m-2">
          <div className="absolute top-4 left-4 text-xl font-bold text-white">
            {currentLocation?.name}
          </div>
          
          {/* Персонаж игрока */}
          <div 
            className="absolute w-12 h-12 bg-blue-500 rounded-full border-2 border-blue-300 transition-all duration-200 shadow-lg"
            style={{
              left: `${gameState.player.position.x}px`,
              top: `${gameState.player.position.y}px`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-b from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
              В
            </div>
          </div>

          {/* NPCs в стиле Тюряга */}
          {locationNpcs.map((npc, index) => (
            <div
              key={npc.id}
              className={`absolute w-12 h-12 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:scale-110 bg-gradient-to-b ${getNpcColor(npc)} shadow-lg`}
              style={{
                left: `${150 + index * 80}px`,
                top: `${120 + index * 30}px`,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => handleNpcInteraction(npc)}
            >
              <div className="w-full h-full rounded-lg flex items-center justify-center text-white font-bold text-lg">
                {getNpcIcon(npc)}
              </div>
              <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-xs text-white bg-black bg-opacity-80 px-2 py-1 rounded whitespace-nowrap border border-gray-500">
                <div className="font-bold">{npc.name}</div>
                <div className="text-yellow-400 text-xs">{npc.status}</div>
              </div>
            </div>
          ))}

          {/* Интерактивные объекты */}
          <div className="absolute bottom-10 left-10 w-8 h-8 bg-brown-600 border border-brown-400 rounded cursor-pointer hover:bg-brown-500 transition-colors" title="Кровать">
          </div>
          <div className="absolute bottom-10 right-10 w-6 h-8 bg-gray-400 border border-gray-300 rounded cursor-pointer hover:bg-gray-300 transition-colors" title="Раковина">
          </div>
        </div>
      </div>

      {/* UI элементы */}
      <div className="absolute top-4 right-4 space-y-2 z-20">
        <Card className="p-3 bg-black bg-opacity-80 text-white border border-gray-600">
          <div className="space-y-2">
            <div className="text-center text-yellow-400 font-bold text-sm">
              {gameState.player.status || 'новичок'}
            </div>
            
            <div className="flex justify-between text-xs">
              <span>Здоровье:</span>
              <span>{gameState.player.health}/100</span>
            </div>
            <Progress value={gameState.player.health} className="h-2" />
            
            <div className="flex justify-between text-xs">
              <span>Энергия:</span>
              <span>{gameState.player.energy}/100</span>
            </div>
            <Progress value={gameState.player.energy} className="h-2" />
            
            <div className="flex justify-between text-xs">
              <span>Уважение:</span>
              <span>{gameState.player.respect || 25}</span>
            </div>
            <Progress value={gameState.player.respect || 25} className="h-2" />
            
            <div className="flex justify-between text-xs">
              <span>Авторитет:</span>
              <span>{gameState.player.authority || 10}</span>
            </div>
            <Progress value={gameState.player.authority || 10} className="h-2" />
          </div>
        </Card>
      </div>

      {/* Кнопки переходов между локациями текущего этапа */}
      <div className="absolute bottom-40 left-4 space-y-2 z-20">
        {getStageLocations().map(location => (
          <button
            key={location.id}
            onClick={() => handleLocationChange(location.id)}
            className={`block px-3 py-1 rounded text-xs transition-colors ${
              gameState.currentLocation === location.id
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-600 text-gray-200 hover:bg-gray-500'
            }`}
          >
            {location.name.length > 15 ? location.name.substring(0, 15) + '...' : location.name}
          </button>
        ))}
        
        {/* Кнопка перехода к следующему этапу */}
        {gameState.currentStage === 'sizo' && (
          <button
            onClick={() => advanceStage('etap')}
            className="block px-3 py-1 rounded text-xs bg-green-600 hover:bg-green-700 text-white mt-4 border border-green-500"
          >
            🚂 На этап
          </button>
        )}
        {gameState.currentStage === 'etap' && (
          <button
            onClick={() => advanceStage('zone')}
            className="block px-3 py-1 rounded text-xs bg-green-600 hover:bg-green-700 text-white mt-4 border border-green-500"
          >
            🏢 Прибыть на зону
          </button>
        )}
      </div>

      {/* Кнопка квестов */}
      <div className="absolute top-20 right-4 z-20">
        <button
          onClick={() => setViewMode('quest')}
          className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition-colors font-bold relative"
        >
          Задания
          {gameState.activeQuest && (
            <Badge className="absolute -top-2 -right-2 bg-red-500">!</Badge>
          )}
        </button>
      </div>

      {/* Мобильные контролы */}
      <MobileControls
        onMove={handlePlayerMove}
        onAction={() => {
          // Проверяем близость к NPCs
          const nearbyNpc = locationNpcs.find((npc, index) => {
            const npcPos = { x: 150 + index * 80, y: 120 + index * 30 };
            const playerPos = gameState.player.position;
            const distance = Math.sqrt(
              Math.pow(npcPos.x - playerPos.x, 2) + Math.pow(npcPos.y - playerPos.y, 2)
            );
            return distance < 60;
          });
          
          if (nearbyNpc) {
            handleNpcInteraction(nearbyNpc);
          }
        }}
      />
    </div>
  );
};

export default GameCanvas;