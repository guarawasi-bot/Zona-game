import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import GameCanvas from './components/GameCanvas';
import AudioSystem from './components/AudioSystem';
import { gameData, gameSettings } from './mock';
import { Toaster } from './components/ui/toaster';

function App() {
  const [gameState, setGameState] = useState({
    currentLocation: 'cell_block_a',
    player: gameData.player,
    activeDialogue: null,
    activeQuest: gameData.quests.find(q => q.status === 'active'),
    inCombat: false,
    gameStarted: false
  });

  const [audioEnabled, setAudioEnabled] = useState(false);

  const startGame = () => {
    setGameState(prev => ({ ...prev, gameStarted: true }));
    setAudioEnabled(true);
  };

  const updateGameState = (updates) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  if (!gameState.gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
            Зона
          </h1>
          <p className="text-gray-300 mb-8 text-lg">
            Аркадная игра про выживание в русской тюрьме
          </p>
          <div className="space-y-4">
            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Начать игру
            </button>
            <div className="text-sm text-gray-400">
              Игра оптимизирована для мобильных устройств
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="App min-h-screen bg-gray-900 text-white overflow-hidden">
        <Routes>
          <Route 
            path="/" 
            element={
              <div className="relative h-screen">
                <GameCanvas 
                  gameState={gameState}
                  updateGameState={updateGameState}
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