import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import GameCanvas from './components/GameCanvas';
import AudioSystem from './components/AudioSystem';
import { gameData, gameSettings } from './mock';
import { Toaster } from './components/ui/toaster';

function App() {
  const [gameState, setGameState] = useState({
    currentLocation: 'sizo_cell', // Начинаем с СИЗО
    currentStage: 'sizo', // sizo -> etap -> zone
    player: {
      ...gameData.player,
      current_stage: 'sizo'
    },
    activeDialogue: null,
    activeQuest: gameData.quests.find(q => q.status === 'active'),
    inCombat: false,
    gameStarted: false,
    storyIntroShown: false
  });

  const [audioEnabled, setAudioEnabled] = useState(false);

  const startGame = () => {
    setGameState(prev => ({ 
      ...prev, 
      gameStarted: true,
      storyIntroShown: true 
    }));
    setAudioEnabled(true);
  };

  const updateGameState = (updates) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const advanceStage = (newStage) => {
    let newLocation = '';
    switch(newStage) {
      case 'etap':
        newLocation = 'train_car';
        break;
      case 'zone':
        newLocation = 'zone_entry';
        break;
      default:
        newLocation = 'sizo_cell';
    }

    setGameState(prev => ({
      ...prev,
      currentStage: newStage,
      currentLocation: newLocation,
      player: {
        ...prev.player,
        current_stage: newStage,
        position: { x: 100, y: 200 }
      }
    }));
  };

  if (!gameState.gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-900 to-gray-900 text-white flex flex-col items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
            ЗОНА
          </h1>
          <h2 className="text-xl text-gray-300 mb-2">Русская Тюрьма</h2>
          <p className="text-gray-400 mb-8 text-sm">
            Аркадная игра про выживание от СИЗО до зоны
          </p>
          
          {!gameState.storyIntroShown && (
            <div className="bg-black bg-opacity-70 p-4 rounded-lg border border-gray-600 mb-6">
              <p className="text-sm text-gray-300 leading-relaxed">
                {gameData.story.introduction}
              </p>
            </div>
          )}
          
          <div className="space-y-4">
            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg border border-red-500"
            >
              Начать отсидку
            </button>
            <div className="text-xs text-gray-500">
              Игра содержит тюремный сленг и реалистичные ситуации
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="App min-h-screen bg-gray-900 text-white overflow-hidden">
        {/* Индикатор текущего этапа */}
        <div className="absolute top-2 left-2 z-50">
          <div className="bg-black bg-opacity-80 px-3 py-1 rounded-lg border border-gray-600">
            <div className="text-xs text-yellow-400 font-bold">
              {gameState.currentStage === 'sizo' && '📋 СИЗО'}
              {gameState.currentStage === 'etap' && '🚂 ЭТАП'}
              {gameState.currentStage === 'zone' && '🏢 ЗОНА'}
            </div>
          </div>
        </div>

        <Routes>
          <Route 
            path="/" 
            element={
              <div className="relative h-screen">
                <GameCanvas 
                  gameState={gameState}
                  updateGameState={updateGameState}
                  advanceStage={advanceStage}
                />
                {audioEnabled && (
                  <AudioSystem 
                    currentLocation={gameState.currentLocation}
                    enabled={audioEnabled}
                  />
                )}
                <Toaster />
              </div>
            } 
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;