import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { gameData } from '../mock';
import { toast } from '../hooks/use-toast';

const DialogSystem = ({ npc, player, onClose, onCombat, updateGameState }) => {
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [showChoices, setShowChoices] = useState(false);

  const currentDialogue = npc.dialogue[currentDialogueIndex];

  useEffect(() => {
    // Автоматически показываем выборы после первого диалога
    const timer = setTimeout(() => {
      if (currentDialogueIndex === 0) {
        setShowChoices(true);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentDialogueIndex]);

  const handleChoice = (choice) => {
    const newReputation = player.reputation + (choice.reputation_effect || 0);
    const newEnergy = player.energy - (choice.energy_cost || 0);

    updateGameState({
      player: {
        ...player,
        reputation: Math.max(0, Math.min(100, newReputation)),
        energy: Math.max(0, newEnergy)
      }
    });

    toast({
      title: choice.reputation_effect > 0 ? "Репутация повышена!" : choice.reputation_effect < 0 ? "Репутация понижена!" : "Нейтральный ответ",
      description: `${choice.reputation_effect || 0} к репутации`,
    });

    // Проверяем вероятность боя
    if (choice.combat_chance && Math.random() * 100 < choice.combat_chance) {
      onCombat();
      return;
    }

    // Переходим к следующему диалогу или закрываем
    if (currentDialogueIndex < npc.dialogue.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1);
      setShowChoices(false);
    } else {
      onClose();
    }
  };

  const getNpcTypeColor = (type) => {
    switch(type) {
      case 'guard': return 'from-red-600 to-red-800';
      case 'boss': return 'from-yellow-600 to-yellow-800';
      default: return 'from-green-600 to-green-800';
    }
  };

  const getNpcTypeText = (type) => {
    switch(type) {
      case 'guard': return 'Охранник';
      case 'boss': return 'Авторитет';
      default: return 'Заключенный';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-4 flex flex-col justify-center">
      {/* Comic-style dialogue */}
      <div className="relative mb-8">
        {/* NPC аватар и имя */}
        <div className="flex items-center mb-4">
          <div className={`w-16 h-16 rounded-full bg-gradient-to-b ${getNpcTypeColor(npc.type)} flex items-center justify-center text-white font-bold text-xl border-4 border-white shadow-lg`}>
            {npc.name.charAt(0)}
          </div>
          <div className="ml-4">
            <h3 className="text-xl font-bold text-white">{npc.name}</h3>
            <Badge variant="secondary" className="mt-1">
              {getNpcTypeText(npc.type)}
            </Badge>
          </div>
        </div>

        {/* Облачко диалога в стиле комикса */}
        <div className="relative">
          <Card className="bg-white text-black shadow-2xl border-4 border-gray-300 rounded-2xl">
            <CardContent className="p-6">
              <p className="text-lg font-medium leading-relaxed">
                {currentDialogue}
              </p>
            </CardContent>
          </Card>
          
          {/* Хвостик облачка */}
          <div className="absolute -bottom-4 left-8 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[20px] border-t-white"></div>
          <div className="absolute -bottom-2 left-9 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[16px] border-t-gray-300"></div>
        </div>
      </div>

      {/* Варианты ответов */}
      {showChoices && (
        <div className="space-y-3 mt-6">
          <h4 className="text-lg font-bold text-white mb-4">Выберите ответ:</h4>
          {gameData.dialogueChoices.map((choice, index) => (
            <Button
              key={choice.id}
              onClick={() => handleChoice(choice)}
              className={`w-full text-left p-4 h-auto ${
                choice.id === 'respectful' ? 'bg-blue-600 hover:bg-blue-700' :
                choice.id === 'aggressive' ? 'bg-red-600 hover:bg-red-700' :
                'bg-gray-600 hover:bg-gray-700'
              } text-white transition-all duration-200 transform hover:scale-105`}
            >
              <div>
                <div className="font-medium">{choice.text}</div>
                <div className="text-sm text-gray-200 mt-1">
                  {choice.reputation_effect && `Репутация: ${choice.reputation_effect > 0 ? '+' : ''}${choice.reputation_effect}`}
                  {choice.combat_chance && ` | Риск драки: ${choice.combat_chance}%`}
                  {choice.energy_cost && ` | Энергия: -${choice.energy_cost}`}
                </div>
              </div>
            </Button>
          ))}
        </div>
      )}

      {/* Кнопка пропуска диалога */}
      {!showChoices && (
        <div className="flex justify-center mt-6">
          <Button
            onClick={() => setShowChoices(true)}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2"
          >
            Продолжить
          </Button>
        </div>
      )}

      {/* Кнопка возврата */}
      <div className="absolute top-4 left-4">
        <Button
          onClick={onClose}
          variant="secondary"
          className="bg-gray-700 hover:bg-gray-600 text-white"
        >
          ← Назад
        </Button>
      </div>
    </div>
  );
};

export default DialogSystem;