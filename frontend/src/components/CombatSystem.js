import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Sword, Shield, MessageSquare, Heart } from 'lucide-react';
import { gameData } from '../mock';
import { toast } from '../hooks/use-toast';

const CombatSystem = ({ player, enemy, onCombatEnd }) => {
  const [playerHealth, setPlayerHealth] = useState(player.health);
  const [enemyHealth, setEnemyHealth] = useState(enemy.health || 100);
  const [playerEnergy, setPlayerEnergy] = useState(player.energy);
  const [combatLog, setCombatLog] = useState([]);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [combatActive, setCombatActive] = useState(true);

  const addToCombatLog = (message) => {
    setCombatLog(prev => [...prev.slice(-4), message]);
  };

  const playerAttack = (move) => {
    if (!isPlayerTurn || !combatActive) return;

    const energyCost = move.energy_cost || 0;
    if (playerEnergy < energyCost) {
      toast({
        title: "Недостаточно энергии!",
        description: "Вы слишком устали для этого действия",
      });
      return;
    }

    setPlayerEnergy(prev => Math.max(0, prev - energyCost));

    let damage = move.damage || 0;
    let message = '';

    switch(move.id) {
      case 'punch':
        damage = Math.floor(damage + Math.random() * 10);
        message = `Вы нанесли удар! Урон: ${damage}`;
        setEnemyHealth(prev => Math.max(0, prev - damage));
        break;
      case 'block':
        message = "Вы заняли оборонительную позицию";
        break;
      case 'intimidate':
        if (Math.random() > 0.5) {
          message = "Ваше запугивание сработало! Противник растерян";
          // Пропускаем ход противника
          setIsPlayerTurn(true);
          addToCombatLog(message);
          return;
        } else {
          message = "Запугивание не сработало";
        }
        break;
    }

    addToCombatLog(message);
    setIsPlayerTurn(false);

    // Проверяем победу
    if (enemyHealth - damage <= 0) {
      setTimeout(() => endCombat('victory'), 1000);
      return;
    }

    // Ход противника
    setTimeout(() => enemyTurn(), 1500);
  };

  const enemyTurn = () => {
    if (!combatActive) return;

    const enemyDamage = Math.floor(10 + Math.random() * 15);
    const newPlayerHealth = Math.max(0, playerHealth - enemyDamage);
    
    setPlayerHealth(newPlayerHealth);
    addToCombatLog(`${enemy.name} атакует! Урон: ${enemyDamage}`);

    if (newPlayerHealth <= 0) {
      setTimeout(() => endCombat('defeat'), 1000);
      return;
    }

    setIsPlayerTurn(true);
  };

  const endCombat = (result) => {
    setCombatActive(false);
    
    let playerUpdates = {
      health: playerHealth,
      energy: playerEnergy
    };

    if (result === 'victory') {
      playerUpdates.experience = player.experience + 50;
      playerUpdates.reputation = Math.min(100, player.reputation + 15);
      playerUpdates.money = player.money + 100;
      
      toast({
        title: "Победа!",
        description: "Вы одержали победу в бою!",
      });
    } else {
      playerUpdates.health = Math.max(1, playerHealth);
      playerUpdates.reputation = Math.max(0, player.reputation - 10);
      
      toast({
        title: "Поражение...",
        description: "Вы проиграли бой",
      });
    }

    setTimeout(() => {
      onCombatEnd({ result, playerUpdates });
    }, 2000);
  };

  const handleEscape = () => {
    if (Math.random() > 0.3) { // 70% шанс убежать
      addToCombatLog("Вы успешно сбежали из боя!");
      setTimeout(() => {
        onCombatEnd({
          result: 'escaped',
          playerUpdates: {
            health: playerHealth,
            energy: Math.max(0, playerEnergy - 20),
            reputation: Math.max(0, player.reputation - 5)
          }
        });
      }, 1000);
    } else {
      addToCombatLog("Побег не удался!");
      setIsPlayerTurn(false);
      setTimeout(() => enemyTurn(), 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 via-gray-900 to-gray-800 p-4 flex flex-col justify-center">
      {/* Заголовок боя */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-white mb-2">Драка!</h2>
        <p className="text-gray-300">Бой с {enemy.name}</p>
      </div>

      {/* Статы персонажей */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Игрок */}
        <Card className="bg-blue-900 bg-opacity-80 border-blue-600">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-center">{player.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="flex justify-between text-sm text-gray-200 mb-1">
                <span>Здоровье</span>
                <span>{playerHealth}/100</span>
              </div>
              <Progress value={playerHealth} className="h-3" />
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-200 mb-1">
                <span>Энергия</span>
                <span>{playerEnergy}/100</span>
              </div>
              <Progress value={playerEnergy} className="h-3" />
            </div>
          </CardContent>
        </Card>

        {/* Противник */}
        <Card className="bg-red-900 bg-opacity-80 border-red-600">
          <CardHeader className="pb-2">
            <CardTitle className="text-white text-center">{enemy.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="flex justify-between text-sm text-gray-200 mb-1">
                <span>Здоровье</span>
                <span>{enemyHealth}/{enemy.health || 100}</span>
              </div>
              <Progress value={enemyHealth} className="h-3" />
            </div>
            <div className="text-center">
              <Badge variant={enemy.hostile ? "destructive" : "secondary"}>
                {enemy.type === 'guard' ? 'Охранник' : enemy.type === 'boss' ? 'Авторитет' : 'Заключенный'}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Лог боя */}
      <Card className="bg-gray-800 bg-opacity-90 border-gray-600 mb-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-center text-lg">Ход боя</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-24 overflow-y-auto space-y-1">
            {combatLog.map((log, index) => (
              <div key={index} className="text-sm text-gray-300 p-2 bg-gray-700 rounded">
                {log}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Действия в бою */}
      {combatActive && isPlayerTurn && (
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-white text-center mb-4">Ваш ход</h3>
          
          <div className="grid grid-cols-1 gap-3">
            {gameData.combatMoves.map((move) => (
              <Button
                key={move.id}
                onClick={() => playerAttack(move)}
                disabled={playerEnergy < (move.energy_cost || 0)}
                className={`w-full text-left p-4 h-auto transition-all duration-200 ${
                  move.id === 'punch' ? 'bg-red-600 hover:bg-red-700' :
                  move.id === 'block' ? 'bg-blue-600 hover:bg-blue-700' :
                  'bg-purple-600 hover:bg-purple-700'
                } text-white`}
              >
                <div className="flex items-center">
                  <div className="mr-3">
                    {move.id === 'punch' && <Sword size={20} />}
                    {move.id === 'block' && <Shield size={20} />}
                    {move.id === 'intimidate' && <MessageSquare size={20} />}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold">{move.name}</div>
                    <div className="text-sm text-gray-200">{move.description}</div>
                    <div className="text-xs text-gray-300 mt-1">
                      {move.damage > 0 && `Урон: ${move.damage} | `}
                      Энергия: -{move.energy_cost || 0}
                    </div>
                  </div>
                </div>
              </Button>
            ))}
          </div>

          {/* Кнопка побега */}
          <Button
            onClick={handleEscape}
            variant="outline"
            className="w-full mt-4 bg-gray-700 hover:bg-gray-600 text-white border-gray-500"
          >
            Попытаться сбежать
          </Button>
        </div>
      )}

      {/* Ход противника */}
      {combatActive && !isPlayerTurn && (
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 text-gray-300">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>Ход противника...</span>
          </div>
        </div>
      )}

      {/* Результат боя */}
      {!combatActive && (
        <div className="text-center">
          <div className="text-lg font-bold text-white mb-4">
            Бой завершен!
          </div>
          <div className="text-gray-300">
            Возвращение к игре...
          </div>
        </div>
      )}
    </div>
  );
};

export default CombatSystem;