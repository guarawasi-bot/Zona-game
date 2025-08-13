import React from 'react';
import { Button } from './ui/button';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Hand } from 'lucide-react';

const MobileControls = ({ onMove, onAction }) => {
  
  const controlButtonClass = "w-16 h-16 bg-gray-700 bg-opacity-80 hover:bg-gray-600 text-white rounded-full flex items-center justify-center transition-all duration-200 transform active:scale-95 touch-manipulation border-2 border-gray-500";

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Кнопка действия */}
      <div className="absolute -top-20 left-8">
        <Button
          onClick={onAction}
          className="w-14 h-14 bg-yellow-600 hover:bg-yellow-700 rounded-full flex items-center justify-center text-white transition-all duration-200 transform active:scale-95 shadow-lg"
          onTouchStart={(e) => e.preventDefault()}
        >
          <Hand size={24} />
        </Button>
        <div className="text-xs text-white text-center mt-1">Действие</div>
      </div>

      {/* Крестовина управления */}
      <div className="relative w-48 h-48">
        {/* Верх */}
        <Button
          onClick={() => onMove('up')}
          className={`absolute top-0 left-1/2 transform -translate-x-1/2 ${controlButtonClass}`}
          onTouchStart={(e) => e.preventDefault()}
        >
          <ChevronUp size={28} />
        </Button>

        {/* Низ */}
        <Button
          onClick={() => onMove('down')}
          className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 ${controlButtonClass}`}
          onTouchStart={(e) => e.preventDefault()}
        >
          <ChevronDown size={28} />
        </Button>

        {/* Лево */}
        <Button
          onClick={() => onMove('left')}
          className={`absolute left-0 top-1/2 transform -translate-y-1/2 ${controlButtonClass}`}
          onTouchStart={(e) => e.preventDefault()}
        >
          <ChevronLeft size={28} />
        </Button>

        {/* Право */}
        <Button
          onClick={() => onMove('right')}
          className={`absolute right-0 top-1/2 transform -translate-y-1/2 ${controlButtonClass}`}
          onTouchStart={(e) => e.preventDefault()}
        >
          <ChevronRight size={28} />
        </Button>

        {/* Центральная кнопка */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gray-800 rounded-full border-2 border-gray-600"></div>
      </div>

      {/* Подсказки для мобильного */}
      <div className="absolute -left-32 top-8 text-xs text-gray-300 space-y-1 z-10">
        <div>🕹️ Перемещение</div>
        <div>✋ Взаимодействие</div>
        <div>💬 Диалоги</div>
        <div>⚔️ Бой</div>
      </div>
    </div>
  );
};

export default MobileControls;