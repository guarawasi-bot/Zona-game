import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Smile, X } from 'lucide-react';

const PrisonJokes = ({ npc, onClose, onHumorBoost }) => {
  const [currentJoke, setCurrentJoke] = useState(0);
  
  const prisonJokes = [
    {
      setup: "Сидят два зэка в камере. Один другому:",
      punchline: "'Слышь, а ты за что сидишь?' - 'За убийство жены.' - 'А я за кражу.' - 'А что украл?' - 'Сердце жены.' - 'Так это же романтика!' - 'Ну да, поэтому её и убил - чтоб не досталась другому!'"
    },
    {
      setup: "Новичок спрашивает у опытного зэка:",
      punchline: "'А когда тут отбой?' - 'А когда срок закончится!'"
    },
    {
      setup: "Объявление на зоне:",
      punchline: "'Меняю 5 лет за грабёж на 3 года за убийство. Доплачу чифиром и анашой!'"
    },
    {
      setup: "Заходит зэк к врачу:",
      punchline: "'Доктор, у меня депрессия!' - 'А сколько дали?' - '15 лет.' - 'Ну так это не депрессия, это диагноз!'"
    },
    {
      setup: "Спрашивает зэк у конвоира:",
      punchline: "'А можно письмо маме написать?' - 'Можно.' - 'А что писать?' - 'Что жив, здоров, скучаю.' - 'А можно правду?' - 'Нельзя, расстроится.'"
    },
    {
      setup: "Два зэка играют в карты:",
      punchline: "'Ставлю свой срок!' - 'Не, братан, так неинтересно. Давай на чужие сроки играть!'"
    },
    {
      setup: "Приходит к вору новичок:",
      punchline: "'Можно вопрос?' - 'Можно.' - 'А почему вы сидите?' - 'А ты стоишь!'"
    },
    {
      setup: "Зэк звонит домой:",
      punchline: "'Алло, мама? Как дела?' - 'Хорошо, сынок, а у тебя?' - 'Да вот, на работе задерживают постоянно...'"
    }
  ];

  const getRandomJoke = () => {
    return prisonJokes[Math.floor(Math.random() * prisonJokes.length)];
  };

  const [displayedJoke] = useState(() => {
    if (npc.humor && npc.humor.length > 0) {
      return { setup: "", punchline: npc.humor[0] };
    }
    return getRandomJoke();
  });

  const handleJokeReaction = (reaction) => {
    let humorBoost = 0;
    let message = "";

    switch(reaction) {
      case 'laugh':
        humorBoost = 15;
        message = "Вы посмеялись! Настроение улучшилось.";
        break;
      case 'groan':
        humorBoost = 5;
        message = "Шутка так себе, но попытка засчитана.";
        break;
      case 'silence':
        humorBoost = -5;
        message = "Вы проигнорировали шутку. Атмосфера напряглась.";
        break;
    }

    onHumorBoost(humorBoost, message);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <Card className="bg-gray-800 border-gray-600 max-w-md w-full">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center">
              <Smile className="mr-2 text-yellow-500" size={20} />
              Зэковский юмор
            </CardTitle>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white"
            >
              <X size={16} />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Аватар рассказчика */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-b from-blue-500 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold">
              {npc.name.charAt(0)}
            </div>
            <div>
              <div className="text-white font-bold">{npc.name}</div>
              <div className="text-gray-400 text-sm">рассказывает анекдот</div>
            </div>
          </div>

          {/* Текст шутки */}
          <div className="bg-gray-700 p-4 rounded-lg border-l-4 border-yellow-500">
            {displayedJoke.setup && (
              <p className="text-gray-300 text-sm mb-2 italic">
                {displayedJoke.setup}
              </p>
            )}
            <p className="text-white font-medium leading-relaxed">
              {displayedJoke.punchline}
            </p>
          </div>

          {/* Варианты реакции */}
          <div className="space-y-2">
            <p className="text-gray-400 text-sm">Ваша реакция:</p>
            
            <Button
              onClick={() => handleJokeReaction('laugh')}
              className="w-full bg-green-600 hover:bg-green-700 text-white text-left"
            >
              😂 Громко засмеяться
              <span className="text-xs text-green-200 ml-2">(+15 настроения)</span>
            </Button>
            
            <Button
              onClick={() => handleJokeReaction('groan')}
              className="w-full bg-yellow-600 hover:bg-yellow-700 text-white text-left"
            >
              😏 Криво улыбнуться
              <span className="text-xs text-yellow-200 ml-2">(+5 настроения)</span>
            </Button>
            
            <Button
              onClick={() => handleJokeReaction('silence')}
              className="w-full bg-gray-600 hover:bg-gray-700 text-white text-left"
            >
              😐 Промолчать
              <span className="text-xs text-gray-300 ml-2">(-5 настроения)</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrisonJokes;