import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { CheckCircle, Circle, Lock, Trophy, Coins, Star } from 'lucide-react';

const QuestSystem = ({ activeQuest, allQuests, player, onClose, updateGameState }) => {
  const [selectedQuest, setSelectedQuest] = useState(activeQuest);

  const handleQuestStart = (quest) => {
    if (quest.status === 'available') {
      const updatedQuests = allQuests.map(q => 
        q.id === quest.id ? { ...q, status: 'active' } : q
      );
      
      updateGameState({
        activeQuest: quest
      });

      setSelectedQuest(quest);
    }
  };

  const handleObjectiveComplete = (questId, objectiveIndex) => {
    // В реальной версии это будет связано с действиями игрока
    console.log(`Выполнена задача ${objectiveIndex} в квесте ${questId}`);
  };

  const getQuestStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-blue-600';
      case 'completed': return 'bg-green-600'; 
      case 'available': return 'bg-yellow-600';
      default: return 'bg-gray-600';
    }
  };

  const getQuestStatusText = (status) => {
    switch(status) {
      case 'active': return 'Активное';
      case 'completed': return 'Завершено';
      case 'available': return 'Доступно';
      default: return 'Заблокировано';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 p-4">
      {/* Заголовок */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Задания</h2>
        <Button
          onClick={onClose}
          variant="secondary"
          className="bg-gray-700 hover:bg-gray-600 text-white"
        >
          ← Назад к игре
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Список квестов */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white mb-4">Доступные задания</h3>
          
          {allQuests.map((quest) => (
            <Card 
              key={quest.id} 
              className={`bg-gray-800 border-gray-600 cursor-pointer transition-all duration-200 hover:scale-105 ${
                selectedQuest?.id === quest.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedQuest(quest)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-lg">{quest.title}</CardTitle>
                  <Badge className={`${getQuestStatusColor(quest.status)} text-white`}>
                    {getQuestStatusText(quest.status)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-3">{quest.description}</p>
                
                {/* Прогресс квеста */}
                {quest.status === 'active' && (
                  <div className="mb-3">
                    <div className="flex justify-between text-sm text-gray-400 mb-1">
                      <span>Прогресс</span>
                      <span>1/{quest.objectives.length}</span>
                    </div>
                    <Progress value={(1 / quest.objectives.length) * 100} className="h-2" />
                  </div>
                )}

                {/* Награды */}
                <div className="flex items-center space-x-4 text-sm">
                  {quest.reward.experience && (
                    <div className="flex items-center text-blue-400">
                      <Star size={14} className="mr-1" />
                      {quest.reward.experience} опыта
                    </div>
                  )}
                  {quest.reward.money && (
                    <div className="flex items-center text-yellow-400">
                      <Coins size={14} className="mr-1" />
                      {quest.reward.money} руб
                    </div>
                  )}
                  {quest.reward.reputation && (
                    <div className="flex items-center text-green-400">
                      <Trophy size={14} className="mr-1" />
                      +{quest.reward.reputation} репутации
                    </div>
                  )}
                </div>

                {/* Кнопка начать квест */}
                {quest.status === 'available' && (
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleQuestStart(quest);
                    }}
                    className="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    Начать задание
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Детали выбранного квеста */}
        {selectedQuest && (
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Детали задания</h3>
            
            <Card className="bg-gray-800 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white text-xl">{selectedQuest.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300">{selectedQuest.description}</p>

                {/* Список задач */}
                <div>
                  <h4 className="text-lg font-bold text-white mb-3">Задачи:</h4>
                  <div className="space-y-2">
                    {selectedQuest.objectives.map((objective, index) => (
                      <div 
                        key={index}
                        className="flex items-center p-3 bg-gray-700 rounded-lg transition-colors hover:bg-gray-600"
                      >
                        <div className="mr-3">
                          {selectedQuest.status === 'completed' ? (
                            <CheckCircle className="text-green-500" size={20} />
                          ) : selectedQuest.status === 'active' && index === 0 ? (
                            <Circle className="text-blue-500" size={20} />
                          ) : (
                            <Lock className="text-gray-500" size={20} />
                          )}
                        </div>
                        <span className={`${
                          selectedQuest.status === 'completed' ? 'text-green-400' :
                          selectedQuest.status === 'active' && index === 0 ? 'text-white' :
                          'text-gray-500'
                        }`}>
                          {objective}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Награды детально */}
                <div className="bg-gray-700 p-4 rounded-lg">
                  <h4 className="text-lg font-bold text-white mb-2">Награды:</h4>
                  <div className="space-y-2">
                    {selectedQuest.reward.experience && (
                      <div className="flex items-center text-blue-400">
                        <Star size={16} className="mr-2" />
                        <span>{selectedQuest.reward.experience} очков опыта</span>
                      </div>
                    )}
                    {selectedQuest.reward.money && (
                      <div className="flex items-center text-yellow-400">
                        <Coins size={16} className="mr-2" />
                        <span>{selectedQuest.reward.money} рублей</span>
                      </div>
                    )}
                    {selectedQuest.reward.reputation && (
                      <div className="flex items-center text-green-400">
                        <Trophy size={16} className="mr-2" />
                        <span>+{selectedQuest.reward.reputation} к репутации</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Статистика игрока */}
      <div className="mt-6">
        <Card className="bg-gray-800 border-gray-600">
          <CardHeader>
            <CardTitle className="text-white">Статистика игрока</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-400">Уровень</div>
              <div className="text-lg font-bold text-white">{player.level}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Опыт</div>
              <div className="text-lg font-bold text-blue-400">{player.experience}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Деньги</div>
              <div className="text-lg font-bold text-yellow-400">{player.money} руб</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Репутация</div>
              <div className="text-lg font-bold text-green-400">{player.reputation}</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QuestSystem;